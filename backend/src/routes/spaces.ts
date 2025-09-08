import { Router } from 'express';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import path from 'path';

const router = Router();

interface Space {
  id: number;
  name: string;
  description?: string;
  modelUrl?: string;
}

const dataFile = path.join(__dirname, '../../data/spaces.json');
const persist = process.env.NODE_ENV !== 'test';

let spaces: Space[] = [];
if (persist && existsSync(dataFile)) {
  try {
    spaces = JSON.parse(readFileSync(dataFile, 'utf-8')) as Space[];
  } catch {
    spaces = [];
  }
}

function save() {
  if (persist) {
    writeFileSync(dataFile, JSON.stringify(spaces, null, 2));
  }
}

router.get('/', (_, res) => {
  res.json(spaces);
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const space = spaces.find(s => s.id === id);
  if (!space) {
    return res.status(404).json({ error: 'Space not found' });
  }
  res.json(space);
});

router.post('/', (req, res) => {
  const { name, description, modelUrl } = req.body;
  if (!name || typeof name !== 'string') {
    return res.status(400).json({ error: 'Name is required' });
  }
  if (modelUrl && typeof modelUrl !== 'string') {
    return res.status(400).json({ error: 'modelUrl must be a string' });
  }
  const newSpace: Space = { id: Date.now(), name, description, modelUrl };
  spaces.push(newSpace);
  save();
  res.status(201).json(newSpace);
});

router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const space = spaces.find(s => s.id === id);
  if (!space) {
    return res.status(404).json({ error: 'Space not found' });
  }
  const { name, description, modelUrl } = req.body;
  if (name && typeof name !== 'string') {
    return res.status(400).json({ error: 'Invalid name' });
  }
  if (description && typeof description !== 'string') {
    return res.status(400).json({ error: 'Invalid description' });
  }
  if (modelUrl && typeof modelUrl !== 'string') {
    return res.status(400).json({ error: 'Invalid modelUrl' });
  }
  if (name) space.name = name;
  if (description !== undefined) space.description = description;
  if (modelUrl !== undefined) space.modelUrl = modelUrl;
  save();
  res.json(space);
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const initialLength = spaces.length;
  spaces = spaces.filter(s => s.id !== id);
  if (spaces.length === initialLength) {
    return res.status(404).json({ error: 'Space not found' });
  }
  save();
  res.status(204).end();
});

export default router;
