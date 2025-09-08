import React from 'react';
import { Space } from './AdminPanel';

interface SpaceSelectorProps {
  spaces: Space[];
  selectedId?: number;
  onChange: (id: number) => void;
}

const SpaceSelector: React.FC<SpaceSelectorProps> = ({ spaces, selectedId, onChange }) => {
  return (
    <select
      value={selectedId ?? ''}
      onChange={e => onChange(Number(e.target.value))}
      style={{ position: 'absolute', top: 20, left: '50%', transform: 'translateX(-50%)' }}
    >
      {spaces.length === 0 && <option value="">No spaces</option>}
      {spaces.map(s => (
        <option key={s.id} value={s.id}>
          {s.name}
        </option>
      ))}
    </select>
  );
};

export default SpaceSelector;
