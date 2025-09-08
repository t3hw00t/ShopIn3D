import React, { useEffect, useState } from 'react';
import ThreeRoom from './components/ThreeRoom';
import InfoOverlay from './components/InfoOverlay';
import AdminPanel, { Space } from './components/AdminPanel';
import SpaceSelector from './components/SpaceSelector';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const App: React.FC = () => {
  const [info, setInfo] = useState<string | null>(null);
  const [spaces, setSpaces] = useState<Space[]>([]);
  const [selectedId, setSelectedId] = useState<number | undefined>();

  const loadSpaces = async (): Promise<Space[]> => {
    const res = await fetch(`${API_BASE}/api/spaces`);
    const data = await res.json();
    setSpaces(data);
    if (!selectedId && data.length > 0) {
      setSelectedId(data[0].id);
    }
    return data;
  };

  useEffect(() => {
    loadSpaces();
  }, []);

  const createSpace = async (space: Omit<Space, 'id'>) => {
    await fetch(`${API_BASE}/api/spaces`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(space)
    });
    const data = await loadSpaces();
    if (data.length === 1) {
      setSelectedId(data[0].id);
    }
  };

  const deleteSpace = async (id: number) => {
    await fetch(`${API_BASE}/api/spaces/${id}`, { method: 'DELETE' });
    const data = await loadSpaces();
    if (selectedId && !data.find(s => s.id === selectedId)) {
      setSelectedId(data[0]?.id);
    }
  };

  return (
    <>
      <ThreeRoom space={spaces.find(s => s.id === selectedId)} onSelect={setInfo} />
      <SpaceSelector spaces={spaces} selectedId={selectedId} onChange={setSelectedId} />
      <InfoOverlay info={info} onClose={() => setInfo(null)} />
      <AdminPanel spaces={spaces} onCreate={createSpace} onDelete={deleteSpace} />
    </>
  );
};

export default App;
