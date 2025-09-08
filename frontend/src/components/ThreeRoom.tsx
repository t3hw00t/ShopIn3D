import React, { Suspense, useMemo } from 'react';
import { Canvas, useLoader, useThree } from '@react-three/fiber';
import { AdaptiveDpr, OrbitControls, Preload, useProgress } from '@react-three/drei';
import { ARButton } from 'three/examples/jsm/webxr/ARButton.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { Space } from './AdminPanel';

interface ThreeRoomProps {
  space?: Space;
  onSelect: (info: string) => void;
}

const LoadingOverlay: React.FC = () => {
  const { progress } = useProgress();
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(0,0,0,0.3)',
        color: '#fff',
        fontFamily: 'system-ui, sans-serif'
      }}
    >
      Loading {progress.toFixed(0)}%
    </div>
  );
};

const Model: React.FC<{ url: string; onSelect: () => void }> = ({ url, onSelect }) => {
  const { gl } = useThree();
  const extensions = useMemo(
    () =>
      (loader: GLTFLoader) => {
        const draco = new DRACOLoader();
        // Use Google CDN for Draco decoder to avoid bundling binaries
        draco.setDecoderPath('https://www.gstatic.com/draco/v1/decoders/');
        loader.setDRACOLoader(draco);

        // Meshopt decoder (pure WASM module)
        loader.setMeshoptDecoder(MeshoptDecoder);

        // KTX2 texture transcoder; uses three's basis transcoder from CDN
        const ktx2 = new KTX2Loader();
        ktx2.setTranscoderPath(
          'https://unpkg.com/three@0.160.0/examples/jsm/libs/basis/'
        );
        ktx2.detectSupport(gl);
        loader.setKTX2Loader(ktx2);
      },
    [gl]
  );

  const gltf = useLoader(GLTFLoader, url, extensions);
  return <primitive object={gltf.scene} onClick={onSelect} />;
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
    <Canvas
      style={{ height: '100vh' }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
      camera={{ position: [0, 1.5, 3], fov: 50 }}
    >
      <ambientLight intensity={0.8} />
      <pointLight position={[10, 10, 10]} intensity={1} />

      <Suspense fallback={<LoadingOverlay />}>
        <Model url={url} onSelect={() => onSelect(info)} />
        <Preload all />
      </Suspense>

      <OrbitControls enableDamping dampingFactor={0.1} />
      <AdaptiveDpr pixelated />
      <XRButton />
    </Canvas>
  );
};

export default ThreeRoom;
