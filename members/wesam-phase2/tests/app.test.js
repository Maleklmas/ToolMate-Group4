'use strict';

const { setup } = require('./helpers');
const { errorHandler } = require('../src/errors');

describe('application shell', () => {
  test('health endpoint answers ok', async () => {
    const { api } = await setup();
    const res = await api.get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
    expect(res.headers['x-powered-by']).toBeUndefined();
  });

  test('unknown routes return 404 with error body', async () => {
    const { api } = await setup();
    const res = await api.get('/nowhere');
    expect(res.status).toBe(404);
    expect(res.body.error).toBe('NotFound');
  });

  test('malformed JSON returns 400 without a stack trace', async () => {
    const { api } = await setup();
    const res = await api.post('/api/users/register').set('Content-Type', 'application/json').send('{bad');
    expect(res.status).toBe(400);
    expect(JSON.stringify(res.body)).not.toContain('at ');
  });

  test('unexpected errors return a generic 500', () => {
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    errorHandler(new Error('boom'), {}, res, () => {});
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'InternalError', message: 'Unexpected server error' });
  });
});
