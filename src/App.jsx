import React, { useState } from 'react';
import CampaignList from './components/CampaignList';

function App() {
  const [wallet, setWallet] = useState(null);

  const connectWallet = async () => {
    // Mock Freighter connection for UI demonstration
    setWallet('GABC1234...');
  };

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Stellar Crowdfunding</h1>
        <button 
          onClick={connectWallet}
          style={{ padding: '0.5rem 1rem', background: wallet ? '#eee' : '#7B16FF', color: wallet ? '#333' : 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          {wallet ? `Connected: ${wallet}` : 'Connect Freighter'}
        </button>
      </header>
      
      <main>
        <p style={{ color: '#666', marginBottom: '2rem' }}>
          Discover and fund open-source projects on the Stellar Network. Funds are secured in Soroban Escrow contracts.
        </p>
        
        <CampaignList />
      </main>
    </div>
  );
}

export default App;
