import React, { useState } from 'react';
import { useWallet } from './WalletProvider';
import { MessageCircle, Send, RefreshCw } from 'lucide-react';

interface HelloWorldContractState {
  message: string;
  userMessage: string | null;
}

export const HelloWorldDemo: React.FC = () => {
  const { isConnected, address, connect } = useWallet();
  const [loading, setLoading] = useState<boolean>(false);
  const [newMessage, setNewMessage] = useState<string>('');
  const [contractState, setContractState] = useState<HelloWorldContractState>({
    message: 'Hello, Sei Network!',
    userMessage: null
  });

  // Mock function to simulate contract interaction
  const fetchMessage = async () => {
    setLoading(true);
    // In a real app, this would call the actual contract
    setTimeout(() => {
      setContractState({
        ...contractState,
        message: 'Hello, Sei Network!'
      });
      setLoading(false);
    }, 1000);
  };

  // Mock function to simulate contract interaction that needs wallet connection
  const updateMessage = async () => {
    if (!isConnected) {
      // Prompt to connect wallet
      await connect();
      return;
    }

    setLoading(true);
    // In a real app, this would call the actual contract
    setTimeout(() => {
      setContractState({
        message: newMessage,
        userMessage: newMessage
      });
      setLoading(false);
      setNewMessage('');
    }, 1500);
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Hello World dApp</h2>
        <button 
          onClick={fetchMessage}
          disabled={loading}
          className="flex items-center gap-1 text-sm bg-blue-700 hover:bg-blue-800 text-white px-3 py-1 rounded-md transition-colors disabled:bg-blue-900"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>
      
      <div className="bg-gray-700 rounded-md p-4 mb-4">
        <h3 className="text-gray-400 text-sm mb-1">Contract Message:</h3>
        <p className="text-white text-lg font-medium">
          {loading ? "Loading..." : contractState.message}
        </p>
      </div>
      
      {isConnected && contractState.userMessage && (
        <div className="bg-gray-700 rounded-md p-4 mb-4">
          <h3 className="text-gray-400 text-sm mb-1">Your Message:</h3>
          <p className="text-white text-lg font-medium">{contractState.userMessage}</p>
        </div>
      )}
      
      <div className="mt-6">
        <h3 className="text-white text-sm mb-2">Update Message</h3>
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <MessageCircle size={16} className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Enter new message"
              className="bg-gray-900 text-white rounded-md py-2 pl-8 pr-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={updateMessage}
            disabled={loading || newMessage.trim() === ''}
            className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors disabled:bg-green-800 disabled:opacity-50"
          >
            <Send size={16} />
            {!isConnected ? "Connect & Send" : "Send"}
          </button>
        </div>
      </div>

      <div className="mt-6 text-sm text-gray-400">
        {!isConnected ? (
          <p>Connect your wallet to update and save messages on the blockchain.</p>
        ) : (
          <p>Your address: {address?.slice(0, 6)}...{address?.slice(-4)}</p>
        )}
      </div>
    </div>
  );
};