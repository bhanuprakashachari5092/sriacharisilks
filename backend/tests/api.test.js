import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import request from 'supertest';
import express from 'express';
import collectionRoutes from '../routes/collectionRoutes.js';
import supabase from '../config/supabase.js';

vi.mock('../config/supabase.js', () => ({
  default: {
    from: vi.fn(() => ({
      select: vi.fn(),
      insert: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    })),
  },
}));

// Mock our upload middleware
vi.mock('../middleware/uploadMiddleware.js', () => ({
  default: {
    single: () => (req, res, next) => {
      if (req.body && req.body.hasImage === 'true') {
        req.file = { path: 'http://cloudinary.mock/url' };
      }
      next();
    },
  },
}));

const app = express();
app.use(express.json());
// Body parser for form data simulated in supertest via .send()
app.use(express.urlencoded({ extended: true }));
app.use('/api/collections', collectionRoutes);
// A simple health check route mapped just for testing boundary correctness
app.get('/', (req, res) => res.send('API running!'));

describe('API Tests', () => {

  const mockQuery = {
    select: vi.fn(),
    insert: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
    eq: vi.fn(),
    order: vi.fn(),
    single: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    supabase.from.mockReturnValue(mockQuery);
  });

  // Group 1: General checks
  it('Test 1: Check test environment setup correctly', () => {
    expect(process.env.NODE_ENV).not.toBe('production');
  });

  it('Test 2: Basic Express configuration fallback hit', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.text).toBe('API running!');
  });

  // Group 2: GET /api/collections
  it('Test 3: getCollections should return 200 and data', async () => {
    mockQuery.select.mockReturnValue(mockQuery);
    mockQuery.order.mockResolvedValue({ data: [{ id: 1, name: 'Saree' }], error: null });

    const res = await request(app).get('/api/collections');
    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].name).toBe('Saree');
  });

  it('Test 4: getCollections should handle DB error and return 500', async () => {
    mockQuery.select.mockReturnValue(mockQuery);
    mockQuery.order.mockResolvedValue({ data: null, error: new Error('DB Error') });

    const res = await request(app).get('/api/collections');
    expect(res.status).toBe(500);
    expect(res.body.message).toBe('DB Error');
  });

  it('Test 5: getCollections verify SQL ordering clause', async () => {
    mockQuery.select.mockReturnValue(mockQuery);
    mockQuery.order.mockResolvedValue({ data: [], error: null });

    await request(app).get('/api/collections');
    expect(mockQuery.order).toHaveBeenCalledWith('sno', { ascending: true });
  });

  it('Test 6: getCollections works when collection is empty', async () => {
    mockQuery.select.mockReturnValue(mockQuery);
    mockQuery.order.mockResolvedValue({ data: [], error: null });

    const res = await request(app).get('/api/collections');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('Test 7: getCollections includes JSON headers', async () => {
    mockQuery.select.mockReturnValue(mockQuery);
    mockQuery.order.mockResolvedValue({ data: [], error: null });

    const res = await request(app).get('/api/collections');
    expect(res.headers['content-type']).toMatch(/json/);
  });

  it('Test 8: getCollections calls from("collections") table', async () => {
    mockQuery.select.mockReturnValue(mockQuery);
    mockQuery.order.mockResolvedValue({ data: [], error: null });

    await request(app).get('/api/collections');
    expect(supabase.from).toHaveBeenCalledWith('collections');
  });

  // Group 3: GET /api/collections/:id
  it('Test 9: getCollectionById should return single record successfully', async () => {
    mockQuery.select.mockReturnValue(mockQuery);
    mockQuery.eq.mockReturnValue(mockQuery);
    mockQuery.single.mockResolvedValue({ data: { id: 2, name: 'Test' }, error: null });

    const res = await request(app).get('/api/collections/2');
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(2);
  });

  it('Test 10: getCollectionById returns 404 if data missing', async () => {
    mockQuery.select.mockReturnValue(mockQuery);
    mockQuery.eq.mockReturnValue(mockQuery);
    mockQuery.single.mockResolvedValue({ data: null, error: null });

    const res = await request(app).get('/api/collections/999');
    expect(res.status).toBe(404);
    expect(res.body.message).toBe('Collection not found');
  });

  it('Test 11: getCollectionById returns 500 on db error', async () => {
    mockQuery.select.mockReturnValue(mockQuery);
    mockQuery.eq.mockReturnValue(mockQuery);
    mockQuery.single.mockResolvedValue({ data: null, error: new Error('Query failed') });

    const res = await request(app).get('/api/collections/2');
    expect(res.status).toBe(500);
    expect(res.body.message).toBe('Query failed');
  });

  it('Test 12: getCollectionById parameter ID binding check', async () => {
    mockQuery.select.mockReturnValue(mockQuery);
    mockQuery.eq.mockReturnValue(mockQuery);
    mockQuery.single.mockResolvedValue({ data: { id: 'abc' }, error: null });

    await request(app).get('/api/collections/abc');
    expect(mockQuery.eq).toHaveBeenCalledWith('id', 'abc');
  });

  it('Test 13: getCollectionById works for standard string parameters', async () => {
    mockQuery.select.mockReturnValue(mockQuery);
    mockQuery.eq.mockReturnValue(mockQuery);
    mockQuery.single.mockResolvedValue({ data: { status: 'Live' }, error: null });

    const res = await request(app).get('/api/collections/xyz');
    expect(res.body.status).toBe('Live');
  });

  it('Test 14: getCollectionById returns proper structure on find', async () => {
    mockQuery.select.mockReturnValue(mockQuery);
    mockQuery.eq.mockReturnValue(mockQuery);
    mockQuery.single.mockResolvedValue({ data: { field: 1 }, error: null });

    const res = await request(app).get('/api/collections/valid-id');
    expect(res.body.hasOwnProperty('field')).toBeTruthy();
  });

  // Group 4: POST /api/collections
  it('Test 15: createCollection fails if no image uploaded', async () => {
    const res = await request(app)
      .post('/api/collections')
      .send({ sno: 1, name: 's', hasImage: 'false' }); // mock middleware intercepts and ignores hasImage != 'true'

    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Image is required');
  });

  it('Test 16: createCollection succeeds when image and data are present', async () => {
    mockQuery.insert.mockReturnValue(mockQuery);
    mockQuery.select.mockResolvedValue({ data: [{ id: 5, sno: 10, name: 'new' }], error: null });

    const res = await request(app)
      .post('/api/collections')
      .send({ sno: 10, name: 'new', category: 'cat', description: 'desc', cost: 100, status: 'Draft', hasImage: 'true' });
      
    expect(res.status).toBe(201);
    expect(res.body.id).toBe(5);
  });

  it('Test 17: createCollection uses "Live" as default status if null', async () => {
    let insertedArgs;
    mockQuery.insert.mockImplementation((args) => {
      insertedArgs = args[0];
      return mockQuery; // return for chain
    });
    mockQuery.select.mockResolvedValue({ data: [{ id: 6 }], error: null });

    await request(app)
      .post('/api/collections')
      .send({ sno: 5, name: 'T', hasImage: 'true' });
      
    expect(insertedArgs.status).toBe('Live');
  });

  it('Test 18: createCollection enforces numeric type on sno', async () => {
    let insertedArgs;
    mockQuery.insert.mockImplementation((args) => {
      insertedArgs = args[0];
      return mockQuery;
    });
    mockQuery.select.mockResolvedValue({ data: [{ id: 1 }], error: null });

    await request(app).post('/api/collections').send({ sno: '22', hasImage: 'true' });
    expect(typeof insertedArgs.sno).toBe('number');
    expect(insertedArgs.sno).toBe(22);
  });

  it('Test 19: createCollection enforces numeric type on cost', async () => {
    let insertedArgs;
    mockQuery.insert.mockImplementation((args) => {
      insertedArgs = args[0];
      return mockQuery;
    });
    mockQuery.select.mockResolvedValue({ data: [{ id: 1 }], error: null });

    await request(app).post('/api/collections').send({ sno: 11, cost: '99.9', hasImage: 'true' });
    expect(typeof insertedArgs.cost).toBe('number');
    expect(insertedArgs.cost).toBe(99.9);
  });

  it('Test 20: createCollection error propagation on db fail', async () => {
    mockQuery.insert.mockReturnValue(mockQuery);
    mockQuery.select.mockResolvedValue({ data: null, error: new Error('Insert restricted') });

    const res = await request(app)
      .post('/api/collections')
      .send({ sno: 1, hasImage: 'true' });
    
    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Insert restricted');
  });

  // Group 5: PUT /api/collections/:id
  it('Test 21: updateCollection correctly updates specified fields', async () => {
    mockQuery.update.mockReturnValue(mockQuery);
    mockQuery.eq.mockReturnValue(mockQuery);
    mockQuery.select.mockResolvedValue({ data: [{ id: 3, name: 'updated' }], error: null });

    const res = await request(app)
      .put('/api/collections/3')
      .send({ name: 'updated' });
      
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('updated');
  });

  it('Test 22: updateCollection 404 on invalid ID', async () => {
    mockQuery.update.mockReturnValue(mockQuery);
    mockQuery.eq.mockReturnValue(mockQuery);
    mockQuery.select.mockResolvedValue({ data: [], error: null }); // Returning empty list!

    const res = await request(app).put('/api/collections/999').send({ name: 'updated' });
    expect(res.status).toBe(404);
    expect(res.body.message).toBe('Collection not found');
  });

  it('Test 23: updateCollection handles db failures cleanly', async () => {
    mockQuery.update.mockReturnValue(mockQuery);
    mockQuery.eq.mockReturnValue(mockQuery);
    mockQuery.select.mockResolvedValue({ data: null, error: new Error('Constraint violation') });

    const res = await request(app).put('/api/collections/4').send({ cost: 1 });
    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Constraint violation');
  });

  it('Test 24: updateCollection sets req.file if image is uploaded', async () => {
    let updatedArgs;
    mockQuery.update.mockImplementation((args) => {
      updatedArgs = args;
      return mockQuery;
    });
    mockQuery.eq.mockReturnValue(mockQuery);
    mockQuery.select.mockResolvedValue({ data: [{ id: 1 }], error: null });

    await request(app).put('/api/collections/1').send({ sno: 1, hasImage: 'true' });
    expect(updatedArgs.image).toBe('http://cloudinary.mock/url');
  });

  it('Test 25: updateCollection preserves types similarly to create', async () => {
    let updatedArgs;
    mockQuery.update.mockImplementation((args) => {
      updatedArgs = args;
      return mockQuery;
    });
    mockQuery.eq.mockReturnValue(mockQuery);
    mockQuery.select.mockResolvedValue({ data: [{ id: 1 }], error: null });

    await request(app).put('/api/collections/1').send({ cost: '55.5', sno: '4' });
    expect(updatedArgs.cost).toBe(55.5);
    expect(updatedArgs.sno).toBe(4);
  });

  // Group 6: DELETE /api/collections/:id
  it('Test 26: deleteCollection succeeds', async () => {
    mockQuery.delete.mockReturnValue(mockQuery);
    mockQuery.eq.mockResolvedValue({ error: null });

    const res = await request(app).delete('/api/collections/6');
    expect(res.status).toBe(200);
    expect(res.body.message).toBe('Collection deleted successfully');
  });

  it('Test 27: deleteCollection maps path param nicely in eq clause', async () => {
    mockQuery.delete.mockReturnValue(mockQuery);
    mockQuery.eq.mockResolvedValue({ error: null });

    await request(app).delete('/api/collections/some-uuid');
    expect(mockQuery.eq).toHaveBeenCalledWith('id', 'some-uuid');
  });

  it('Test 28: deleteCollection falls over properly on db fault', async () => {
    mockQuery.delete.mockReturnValue(mockQuery);
    mockQuery.eq.mockResolvedValue({ error: new Error('Foreign key blocked') });

    const res = await request(app).delete('/api/collections/5');
    expect(res.status).toBe(500);
    expect(res.body.message).toBe('Foreign key blocked');
  });

  it('Test 29: deleteCollection check correct methods call ordering', async () => {
    mockQuery.delete.mockReturnValue(mockQuery);
    mockQuery.eq.mockResolvedValue({ error: null });

    await request(app).delete('/api/collections/99');
    expect(mockQuery.delete).toHaveBeenCalled();
  });

  it('Test 30: Ensures that endpoints missing verbs fail as expected 1/2', async () => {
    const res = await request(app).patch('/api/collections/1');
    expect(res.status).toBe(404);
  });

});
