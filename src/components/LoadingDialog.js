import React from 'react';

function LoadingDialog() {
  return <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'rgba(0,0,0,0.5)', color: 'white', padding: '20px' }}>Loading...</div>;
}

export default LoadingDialog;