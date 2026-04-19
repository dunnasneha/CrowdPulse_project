import React, { useState } from 'react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalAttendence: 58402,
    avgWait: "3.5m",
    incidents: 0
  });

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', height: '100vh', background: '#050510' }}>
      {/* Main Panel */}
      <div style={{ padding: '20px', borderRight: '1px solid #1a1a3a' }}>
        <header style={{ marginBottom: '30px', display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ color: '#fff', margin: 0 }}>Stadium Command Center</h1>
            <p style={{ color: '#667' }}>Real-time Crowd Orchestration</p>
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <MetricCard label="Total Crowd" value={stats.totalAttendence} color="#00f2ff" />
            <MetricCard label="Avg Wait" value={stats.avgWait} color="#7000ff" />
            <MetricCard label="Incidents" value={stats.incidents} color="#ff0055" />
          </div>
        </header>

        <div style={{ height: '500px', background: '#0a0a1f', borderRadius: '12px', position: 'relative', border: '1px solid #1a1a3a' }}>
           <div style={{ padding: '20px', color: '#334' }}>Digital Twin Map Layer</div>
           {/* Visual simulation of movement vectors */}
           <div style={{ position: 'absolute', top: '20%', left: '30%', width: '100px', height: '100px', background: 'radial-gradient(circle, rgba(255,0,0,0.1) 0%, transparent 70%)' }} />
        </div>
      </div>

      {/* Sidebar */}
      <div style={{ background: '#0a0a1f', padding: '20px' }}>
        <h3 style={{ borderBottom: '1px solid #1a1a3a', paddingBottom: '10px' }}>Staff Task Queue</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <TaskItem priority="high" loc="GATE_D" task="Congestion detected. Open overflow lanes." />
          <TaskItem priority="med" loc="SEC_204" task="Spillage near concession hub." />
          <TaskItem priority="low" loc="REST_10" task="Routine sanitation alert." />
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ label, value, color }) => (
  <div style={{ background: '#10102a', padding: '15px 25px', borderRadius: '10px', textAlign: 'center', borderBottom: `3px solid ${color}` }}>
    <div style={{ fontSize: '10px', color: '#667', textTransform: 'uppercase' }}>{label}</div>
    <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{value}</div>
  </div>
);

const TaskItem = ({ priority, loc, task }) => (
  <div style={{ background: '#16163a', padding: '15px', borderRadius: '8px', borderLeft: `4px solid ${priority === 'high' ? '#ff0055' : '#ffaa00'}` }}>
    <div style={{ fontSize: '11px', color: '#88a' }}>{loc} • {priority.toUpperCase()}</div>
    <div style={{ fontSize: '13px', marginTop: '5px' }}>{task}</div>
    <button style={{ marginTop: '10px', background: 'none', border: '1px solid #336', color: '#88a', fontSize: '10px', padding: '4px 8px', borderRadius: '4px' }}>Acknowledge</button>
  </div>
);

export default Dashboard;
