import React from 'react';

interface InfoOverlayProps {
  info: string | null;
  onClose: () => void;
}

const InfoOverlay: React.FC<InfoOverlayProps> = ({ info, onClose }) => (
  <div
    style={{
      position: 'absolute',
      top: 20,
      left: 20,
      background: 'rgba(0,0,0,0.5)',
      color: '#fff',
      padding: '10px',
      borderRadius: '4px'
    }}
  >
    <h2>ShopIn3D</h2>
    {info ? (
      <>
        <p>{info}</p>
        <button onClick={onClose}>Close</button>
      </>
    ) : (
      <p>Click the model to explore the product.</p>
    )}
  </div>
);

export default InfoOverlay;
