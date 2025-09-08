import React from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { ARButton } from 'three/examples/jsm/webxr/ARButton.js';
import { Space } from './AdminPanel';

interface ThreeRoomProps {
  space?: Space;
  onSelect: (info: string) => void;
}

const Model: React.FC<{ url: string; onSelect: () => void }> = ({ url, onSelect }) => {
  const { scene } = useGLTF(url);
  return <primitive object={scene} onClick={onSelect} />;
};

const XRButton: React.FC = () => {
  const { gl } = useThree();
  React.useEffect(() => {
    gl.xr.enabled = true;
    const button = ARButton.createButton(gl);
    document.body.appendChild(button);
    return () => {
      document.body.removeChild(button);
    };
  }, [gl]);
  return null;
};

const ThreeRoom: React.FC<ThreeRoomProps> = ({ space, onSelect }) => {
  const defaultUrl = 'https://modelviewer.dev/shared-assets/models/Astronaut.glb';
  const url = space?.modelUrl || defaultUrl;
  const info = space
    ? `${space.name}: ${space.description || ''}`
    : 'Astronaut: a placeholder product';

  return (
    <Canvas style={{ height: '100vh' }}>
      <ambientLight />
      <pointLight position={[10, 10, 10]} />
      <Model url={url} onSelect={() => onSelect(info)} />
      <OrbitControls />
      <XRButton />
    </Canvas>
  );
};

useGLTF.preload('https://modelviewer.dev/shared-assets/models/Astronaut.glb');

export default ThreeRoom;
