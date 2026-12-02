import React from 'react';

const stats = [
  { label: 'Students', value: '6,266+', icon: '🎓' },
  { label: 'Faculty', value: '280+', icon: '👨‍🏫' },
  { label: 'Departments', value: '15', icon: '🏛️' },
  { label: 'Established', value: '1961', icon: '📅' },
  { label: 'Campus Area', value: '222 Acres', icon: '🌳' },
  { label: 'NIRF Rank', value: '62', icon: '🏆' },
];

const InstituteStats = () => {
  return (
    <div style={{
      background: '#003580',
      padding: '10px 0',
      borderTop: '3px solid #c00',
      borderBottom: '3px solid #c00',
      marginBottom: '0',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 10px',
        display: 'flex',
        justifyContent: 'space-around',
        flexWrap: 'wrap',
        gap: '5px',
      }}>
        {stats.map((stat, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '5px 15px',
              color: '#fff',
              borderRight: idx < stats.length - 1 ? '1px solid rgba(255,255,255,0.2)' : 'none',
            }}
          >
            <div style={{ fontSize: '20px', marginBottom: '2px' }}>{stat.icon}</div>
            <div style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: '#ffd700',
              lineHeight: '1',
            }}>{stat.value}</div>
            <div style={{ fontSize: '11px', color: '#ccc', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InstituteStats;
