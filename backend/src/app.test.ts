import request from 'supertest';
import app from './app';

describe('App', () => {
  it('should return 200 OK and status on /api/health', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('status', 'ok');
  });
});
