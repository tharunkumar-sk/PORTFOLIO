import React from 'react';

function TestApp() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0a0f1e', 
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '2rem'
    }}>
      <div>
        <h1>✅ React is Working!</h1>
        <p style={{ fontSize: '1rem', marginTop: '1rem', color: '#06b6d4' }}>
          If you see this, the app is loading correctly.
        </p>
      </div>
    </div>
  );
}

export default TestApp;
hi