import React, { useState, useEffect } from 'react';

const App = () => {
  const [densities, setDensities] = useState({
    "SEC_101": 0.2,
    "SEC_102": 0.5,
    "GATE_A": 0.1
  });

  const [activeTab, setActiveTab] = useState('map');

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{ padding: '20px', borderBottom: '1px solid #333', background: 'rgba(0,0,0,0.5)' }}>
        <h2 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--primary)' }}>CROWDPULSE</h2>
      </header>

      {/* Main Content */}
      <main style={{ flex: 1, overflowY: 'auto', padding: '10px' }}>
        {activeTab === 'map' ? (
          <div style={{ position: 'relative', height: '300px', background: '#111', borderRadius: '12px', overflow: 'hidden' }}>
            <div style={{ textAlign: 'center', paddingTop: '100px', color: '#666' }}>
              Interactive Stadium Plan
            </div>
            {Object.entries(densities).map(([id, val]) => (
              <div key={id} style={{ 
                position: 'absolute', 
                top: Math.random() * 200, 
                left: Math.random() * 200,
                width: '40px', height: '40px',
                borderRadius: '50%',
                background: val > 0.4 ? 'rgba(255,0,0,0.4)' : 'rgba(0,255,0,0.2)',
                border: '1px solid white'
              }}>
                <span style={{ fontSize: '8px' }}>{id}</span>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <div className="glass-card">
              <h3>Section 102 Concessions</h3>
              <p>Wait Time: <span className="status-med"> ~5 mins</span></p>
            </div>
            <div className="glass-card">
              <h3>North Gate Restrooms</h3>
              <p>Wait Time: <span className="status-low"> ~1 min</span></p>
            </div>
          </div>
        )}
      </main>

      {/* Navigation */}
      <nav style={{ display: 'flex', background: '#111', padding: '15px' }}>
        <button onClick={() => setActiveTab('map')} style={{ flex: 1, background: 'none', border: 'none', color: activeTab === 'map' ? 'var(--primary)' : '#666' }}>Map</button>
        <button onClick={() => setActiveTab('wait')} style={{ flex: 1, background: 'none', border: 'none', color: activeTab === 'wait' ? 'var(--primary)' : '#666' }}>Wait Times</button>
        <button style={{ flex: 1, background: 'none', border: 'none', color: '#666' }}>Me</button>
      </nav>
    </div>
  );
};

export default App;
