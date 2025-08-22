import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface WalletContextType {
  isConnected: boolean;
  address: string | null;
  balance: string;
  connect: () => Promise<void>;
  disconnect: () => void;
  signAndBroadcast: (msgs: any[]) => Promise<any>;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

interface WalletProviderProps {
  children: ReactNode;
}

export const WalletProvider: React.FC<WalletProviderProps> = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState('0');

  const connect = async () => {
    try {
      if (window.keplr) {
        await window.keplr.enable('pacific-1');
        const offlineSigner = window.keplr.getOfflineSigner('pacific-1');
        const accounts = await offlineSigner.getAccounts();
        
        if (accounts.length > 0) {
          setAddress(accounts[0].address);
          setIsConnected(true);
          await fetchBalance(accounts[0].address);
        }
      } else {
        alert('Please install Keplr wallet');
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    }
  };

  const disconnect = () => {
    setIsConnected(false);
    setAddress(null);
    setBalance('0');
  };

  const fetchBalance = async (addr: string) => {
    try {
      const response = await fetch(`https://rest.pacific-1.sei.io/cosmos/bank/v1beta1/balances/${addr}`);
      const data = await response.json();
      const seiBalance = data.balances.find((b: any) => b.denom === 'usei');
      setBalance(seiBalance ? (parseInt(seiBalance.amount) / 1000000).toString() : '0');
    } catch (error) {
      console.error('Failed to fetch balance:', error);
    }
  };

  const signAndBroadcast = async (msgs: any[]) => {
    if (!window.keplr || !address) {
      throw new Error('Wallet not connected');
    }

    try {
      const offlineSigner = window.keplr.getOfflineSigner('pacific-1');
      const client = await import('@cosmjs/stargate').then(m => m.SigningStargateClient.connectWithSigner(
        'https://rpc.pacific-1.sei.io',
        offlineSigner
      ));

      const fee = {
        amount: [{ denom: 'usei', amount: '20000' }],
        gas: '200000',
      };

      return await client.signAndBroadcast(address, msgs, fee);
    } catch (error) {
      console.error('Transaction failed:', error);
      throw error;
    }
  };

  useEffect(() => {
    if (address) {
      fetchBalance(address);
    }
  }, [address]);

  const value: WalletContextType = {
    isConnected,
    address,
    balance,
    connect,
    disconnect,
    signAndBroadcast,
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};

declare global {
  interface Window {
    keplr: any;
  }
}
