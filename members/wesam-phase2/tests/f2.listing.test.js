'use strict';

const { setup } = require('./helpers');

describe('F2 Tool Listing', () => {
  let ctx;
  let owner;

  const create = (body, who = owner) => ctx.api.post('/api/tools').set('Authorization', who.auth).send(body);
  const valid = { name: 'Hedge trimmer', category: 'Garden', deposit: 15, description: 'Electric, 50 cm blade' };

  beforeEach(async () => {
    ctx = await setup();
    owner = await ctx.resident('Owner', { houseNumber: 'E-3' });
  });

  test('TC-10 a complete listing is created (201) and is Available', async () => {
    const res = await create(valid);
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ ...valid, status: 'Available', ownerId: owner.id });
    expect(res.body.houseNumber).toBeUndefined();
  });

  test('TC-10 missing name and category, and a negative deposit, fail with 400 naming the fields', async () => {
    const res = await create({ deposit: -5 });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('BadRequest');
    expect(res.body.fields.map((f) => f.field).sort()).toEqual(['category', 'deposit', 'name']);
  });

  test.each([
    ['empty name', { ...valid, name: '   ' }, 'name'],
    ['name over 80 characters', { ...valid, name: 'x'.repeat(81) }, 'name'],
    ['deposit as text', { ...valid, deposit: '15' }, 'deposit'],
    ['deposit above the maximum', { ...valid, deposit: 10001 }, 'deposit'],
    ['query operator as category (QR-10)', { ...valid, category: { $gt: '' } }, 'category'],
    ['description that is not text', { ...valid, description: 42 }, 'description'],
  ])('TC-10 %s is rejected with 400', async (_label, body, field) => {
    const res = await create(body);
    expect(res.status).toBe(400);
    expect(res.body.fields).toEqual([expect.objectContaining({ field })]);
  });

  test('TC-10 boundary values: deposit 0 and a 80-character name are accepted', async () => {
    const res = await create({ name: 'n'.repeat(80), category: 'Garden', deposit: 0 });
    expect(res.status).toBe(201);
  });

  test('a body that is not an object reports every required field', async () => {
    const res = await ctx.api.post('/api/tools').set('Authorization', owner.auth)
      .set('Content-Type', 'application/json').send('[]');
    expect(res.status).toBe(400);
    expect(res.body.fields).toHaveLength(3);
  });

  test('TC-08 an unverified resident cannot create a listing (403)', async () => {
    const pending = await ctx.resident('Pending', { verified: false });
    expect((await create(valid, pending)).status).toBe(403);
  });

  test('the owner edits a listing; sent fields are validated, missing ones kept', async () => {
    const tool = (await create(valid)).body;
    const edit = await ctx.api.put(`/api/tools/${tool.id}`).set('Authorization', owner.auth)
      .send({ deposit: 25, name: '  Hedge trimmer XL ' });
    expect(edit.status).toBe(200);
    expect(edit.body).toMatchObject({ name: 'Hedge trimmer XL', deposit: 25, category: 'Garden' });
    const bad = await ctx.api.put(`/api/tools/${tool.id}`).set('Authorization', owner.auth).send({ deposit: -1 });
    expect(bad.status).toBe(400);
  });

  test('only the owner can edit or delete; unknown tools return 404', async () => {
    const tool = (await create(valid)).body;
    const other = await ctx.resident('Other');
    expect((await ctx.api.put(`/api/tools/${tool.id}`).set('Authorization', other.auth).send({ deposit: 1 })).status).toBe(403);
    expect((await ctx.api.delete(`/api/tools/${tool.id}`).set('Authorization', other.auth)).status).toBe(403);
    expect((await ctx.api.put('/api/tools/missing').set('Authorization', owner.auth).send({})).status).toBe(404);
  });

  test('a listing is deleted (204) unless it has an active booking (409)', async () => {
    const tool = (await create(valid)).body;
    const borrower = await ctx.resident('Borrower');
    const booking = await ctx.api.post('/api/bookings').set('Authorization', borrower.auth)
      .send({ toolId: tool.id, startDate: '2027-06-01', endDate: '2027-06-02' });
    expect((await ctx.api.delete(`/api/tools/${tool.id}`).set('Authorization', owner.auth)).status).toBe(409);
    await ctx.api.post(`/api/bookings/${booking.body.id}/reject`).set('Authorization', owner.auth);
    expect((await ctx.api.delete(`/api/tools/${tool.id}`).set('Authorization', owner.auth)).status).toBe(204);
    expect((await ctx.api.get(`/api/tools/${tool.id}`)).status).toBe(404);
  });

  test('a created listing can be found in the public catalog (F3) without the house number', async () => {
    await create(valid);
    const res = await ctx.api.get('/api/tools?q=hedge');
    expect(res.body.count).toBe(1);
    expect(JSON.stringify(res.body)).not.toContain('E-3');
  });
});
