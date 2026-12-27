'use strict';

const { setup, ADMIN_TOKEN } = require('./helpers');

describe('F1 Resident Verification (baseline)', () => {
  let ctx;
  beforeEach(async () => { ctx = await setup(); });

  test('registration requires name and houseNumber', async () => {
    const res = await ctx.api.post('/api/users/register').send({ name: 'Sara' });
    expect(res.status).toBe(400);
  });

  test('registration returns a token and Pending status', async () => {
    const res = await ctx.api.post('/api/users/register').send({ name: 'Sara', houseNumber: 'B-4' });
    expect(res.status).toBe(201);
    expect(res.body.status).toBe('Pending');
    expect(res.body.token).toHaveLength(48);
    expect(res.body.houseNumber).toBeUndefined();
  });

  test('only the admin can verify a resident', async () => {
    const sara = await ctx.resident('Sara', { verified: false });
    const omar = await ctx.resident('Omar');
    const denied = await ctx.api.post(`/api/users/${sara.id}/verify`).set('Authorization', omar.auth);
    expect(denied.status).toBe(403);
    const ok = await ctx.api.post(`/api/users/${sara.id}/verify`).set('Authorization', `Bearer ${ADMIN_TOKEN}`);
    expect(ok.status).toBe(200);
    expect(ok.body.status).toBe('Verified');
  });

  test('verifying an unknown user returns 404', async () => {
    const res = await ctx.api.post('/api/users/nope/verify').set('Authorization', `Bearer ${ADMIN_TOKEN}`);
    expect(res.status).toBe(404);
  });

  test('missing or invalid tokens return 401', async () => {
    expect((await ctx.api.post('/api/bookings').send({})).status).toBe(401);
    const bad = await ctx.api.post('/api/bookings').set('Authorization', 'Bearer wrong').send({});
    expect(bad.status).toBe(401);
  });

  test('TC-08 an unverified resident cannot book (403)', async () => {
    const owner = await ctx.resident('Owner');
    const tool = await ctx.seedTool(owner);
    const pending = await ctx.resident('Pending', { verified: false });
    const res = await ctx.api.post('/api/bookings').set('Authorization', pending.auth)
      .send({ toolId: tool.id, startDate: '2027-01-01', endDate: '2027-01-02' });
    expect(res.status).toBe(403);
  });
});
