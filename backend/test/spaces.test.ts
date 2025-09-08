import request from 'supertest';
import app from '../src/index';

describe('Spaces API', () => {
  it('requires name when creating a space', async () => {
    const res = await request(app).post('/api/spaces').send({});
    expect(res.status).toBe(400);
  });

  it('creates, fetches and deletes a space', async () => {
    const create = await request(app)
      .post('/api/spaces')
      .send({ name: 'Test Room', description: 'temp' });
    expect(create.status).toBe(201);
    const id = create.body.id;

    const get = await request(app).get(`/api/spaces/${id}`);
    expect(get.status).toBe(200);
    expect(get.body.name).toBe('Test Room');

    const del = await request(app).delete(`/api/spaces/${id}`);
    expect(del.status).toBe(204);

    const getMissing = await request(app).get(`/api/spaces/${id}`);
    expect(getMissing.status).toBe(404);
  });

  it('updates a space', async () => {
    const create = await request(app)
      .post('/api/spaces')
      .send({ name: 'Old', description: 'desc', modelUrl: '/old.glb' });
    const id = create.body.id;

    const update = await request(app)
      .put(`/api/spaces/${id}`)
      .send({ name: 'New', modelUrl: '/new.glb' });
    expect(update.status).toBe(200);
    expect(update.body.name).toBe('New');
    expect(update.body.modelUrl).toBe('/new.glb');
  });
});
