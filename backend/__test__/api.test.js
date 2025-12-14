// __tests__/api.test.js
const request = require('supertest');
const app = require('../servertest'); // Importing your app

describe('API Endpoints', () => {

  // Test 1: Check if the base route works (This should PASS)
  it('GET / should return Server is running', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toEqual(200);
    expect(res.text).toEqual('Server is running');
  });

  // Test 2: TDD - We want a new route /api/health (This should FAIL)
  it('GET /api/health should return json with status ok', async () => {
    const res = await request(app).get('/api/health');
    
    // We expect a 200 OK status
    expect(res.statusCode).toEqual(200);
    // We expect a specific JSON response
    expect(res.body).toEqual({ status: 'Active', time: expect.any(String) });
  });

});