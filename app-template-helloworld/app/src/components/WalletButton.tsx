import React from 'react';
import { useWallet } from './WalletProvider';
import { Wallet, LogOut } from 'lucide-react';

export const WalletButton: React.FC = () => {
  const { isConnected, address, balance, connect, disconnect } = useWallet();

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-3 bg-gray-800 rounded-lg p-3">
        <div className="text-sm">
          <div className="text-gray-300">{formatAddress(address)}</div>
          <div className="text-gray-400">{balance} SEI</div>
        </div>
        <button
          onClick={disconnect}
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md transition-colors"
        >
          <LogOut size={16} />
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={connect}
      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
    >
      <Wallet size={16} />
      Connect Wallet
    </button>
  );
};
