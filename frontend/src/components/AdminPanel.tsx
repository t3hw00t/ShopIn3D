import React, { useState } from 'react';

export interface Space {
  id: number;
  name: string;
  description?: string;
  modelUrl?: string;
}

interface AdminPanelProps {
  spaces: Space[];
  onCreate: (space: Omit<Space, 'id'>) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ spaces, onCreate, onDelete }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [modelUrl, setModelUrl] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onCreate({ name, description, modelUrl });
    setName('');
    setDescription('');
    setModelUrl('');
  };

  return (
    <div
      style={{
        position: 'absolute',
        top: 20,
        right: 20,
        background: 'rgba(255,255,255,0.9)',
        padding: '10px',
        borderRadius: '4px'
      }}
    >
      <h2>Admin Panel</h2>
      <form onSubmit={submit} style={{ marginBottom: '10px' }}>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Name"
          required
        />
        <input
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Description"
          style={{ marginLeft: '5px' }}
        />
        <input
          value={modelUrl}
          onChange={e => setModelUrl(e.target.value)}
          placeholder="Model URL"
          style={{ marginLeft: '5px' }}
        />
        <button type="submit" style={{ marginLeft: '5px' }}>
          Add
        </button>
      </form>
      <ul>
        {spaces.map(s => (
          <li key={s.id}>
            {s.name}
            <button
              onClick={() => onDelete(s.id)}
              style={{ marginLeft: '5px' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminPanel;
