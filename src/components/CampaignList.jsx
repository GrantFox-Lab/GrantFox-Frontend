import React, { useState, useEffect } from 'react';

function CampaignList() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, this would fetch from http://localhost:3001/api/campaigns
    // Mocking response for demo
    setTimeout(() => {
      setCampaigns([
        {
          id: 'c1',
          title: 'Open Source Security Audit',
          description: 'Fund an independent security audit of our Soroban smart contracts.',
          targetAmount: 50000,
          raisedAmount: 12500,
          status: 'ACTIVE',
        },
        {
          id: 'c2',
          title: 'Stellar Content Creation Bounty',
          description: 'Write 10 technical articles about Soroban on Stellar.',
          targetAmount: 2000,
          raisedAmount: 2000,
          status: 'FUNDED',
        }
      ]);
      setLoading(false);
    }, 500);
  }, []);

  if (loading) return <p>Loading campaigns...</p>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {campaigns.map(camp => {
        const progress = (camp.raisedAmount / camp.targetAmount) * 100;
        return (
          <div key={camp.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem' }}>{camp.title}</h2>
              <span style={{ 
                background: camp.status === 'ACTIVE' ? '#e6f7ff' : '#f6ffed', 
                color: camp.status === 'ACTIVE' ? '#1890ff' : '#52c41a',
                padding: '2px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' 
              }}>
                {camp.status}
              </span>
            </div>
            
            <p style={{ margin: '0 0 1rem 0', color: '#555' }}>{camp.description}</p>
            
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '4px' }}>
                <span>{camp.raisedAmount.toLocaleString()} XLM raised</span>
                <span>{camp.targetAmount.toLocaleString()} XLM goal</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: '#eee', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${Math.min(progress, 100)}%`, height: '100%', background: '#7B16FF' }} />
              </div>
            </div>
            
            <button 
              disabled={camp.status !== 'ACTIVE'}
              style={{ width: '100%', padding: '0.75rem', background: camp.status === 'ACTIVE' ? '#7B16FF' : '#ccc', color: 'white', border: 'none', borderRadius: '4px', cursor: camp.status === 'ACTIVE' ? 'pointer' : 'not-allowed', fontWeight: 'bold' }}
            >
              {camp.status === 'ACTIVE' ? 'Fund Campaign' : 'Funding Closed'}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default CampaignList;
