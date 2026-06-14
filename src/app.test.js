const request = require('supertest');
const app = require('./app');

test('GET / should return message', async () => {
  const res = await request(app).get('/');

  expect(res.statusCode).toBe(200);
  // expect(res.text).toBe('Hello from Jenkins CI/CD!');
  expect(res.text).toBe('Hello Jenkins Auto Deploy!');
});