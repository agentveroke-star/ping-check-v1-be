const request = require('supertest');
const app = require('../app');

describe('API Endpoints', () => {
  describe('GET /api/ping', () => {
    it('should return pong with service name and timestamp', async () => {
      const response = await request(app)
        .get('/api/ping')
        .expect('Content-Type', /json/)
        .expect(200);
      
      expect(response.body).toHaveProperty('message', 'pong');
      expect(response.body).toHaveProperty('service', 'ping-check-v1');
      expect(response.body).toHaveProperty('timestamp');
      expect(typeof response.body.timestamp).toBe('string');
      
      // Check if timestamp is valid ISO format
      const timestamp = new Date(response.body.timestamp);
      expect(timestamp.toISOString()).toBe(response.body.timestamp);
    });
  });
  
  describe('GET /api/health', () => {
    it('should return health status ok', async () => {
      const response = await request(app)
        .get('/api/health')
        .expect('Content-Type', /json/)
        .expect(200);
      
      expect(response.body).toEqual({ status: 'ok' });
    });
  });
  
  describe('GET /', () => {
    it('should return API documentation', async () => {
      const response = await request(app)
        .get('/')
        .expect('Content-Type', /json/)
        .expect(200);
      
      expect(response.body).toHaveProperty('message', 'Ping Check v1 Backend API');
      expect(response.body).toHaveProperty('endpoints');
      expect(response.body.endpoints).toHaveProperty('ping', '/api/ping');
      expect(response.body.endpoints).toHaveProperty('health', '/api/health');
    });
  });
  
  describe('404 handler', () => {
    it('should return 404 for unknown routes', async () => {
      const response = await request(app)
        .get('/api/unknown')
        .expect('Content-Type', /json/)
        .expect(404);
      
      expect(response.body).toHaveProperty('error', 'Not Found');
    });
  });
});
