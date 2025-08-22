import React from 'react';
import { HelloWorldDemo } from './components/HelloWorldDemo';
import { WalletButton } from './components/WalletButton';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <header className="bg-gray-800 p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-white">Sei dApp Demo</h1>
          <WalletButton />
        </div>
      </header>
      
      <main className="flex-1 container mx-auto p-6 flex items-center justify-center">
        <HelloWorldDemo />
      </main>
      
      <footer className="bg-gray-800 py-3 text-center text-gray-400 text-sm">
        <p>A simple decentralized application on Sei Network</p>
      </footer>
    </div>
  );
}

export default App;