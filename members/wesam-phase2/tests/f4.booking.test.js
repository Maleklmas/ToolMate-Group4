'use strict';

const { setup } = require('./helpers');

describe('F4 Booking & Conflict Engine (baseline)', () => {
  let ctx;
  let owner;
  let borrower;
  let tool;

  const book = (who, startDate, endDate, toolId = tool.id) => ctx.api.post('/api/bookings')
    .set('Authorization', who.auth).send({ toolId, startDate, endDate });

  beforeEach(async () => {
    ctx = await setup();
    owner = await ctx.resident('Owner', { houseNumber: 'D-7' });
    borrower = await ctx.resident('Borrower');
    tool = await ctx.seedTool(owner);
  });

  test('TC-01 0-day booking is rejected (400)', async () => {
    expect((await book(borrower, '2027-01-05', '2027-01-05')).status).toBe(400);
  });

  test('TC-02 1-day booking is created as Pending (201)', async () => {
    const res = await book(borrower, '2027-01-05', '2027-01-06');
    expect(res.status).toBe(201);
    expect(res.body.status).toBe('Pending');
    expect(res.body.days).toBe(1);
  });

  test('TC-03 7-day booking is accepted (201)', async () => {
    expect((await book(borrower, '2027-01-01', '2027-01-08')).status).toBe(201);
  });

  test('TC-04 8-day booking is rejected (400)', async () => {
    expect((await book(borrower, '2027-01-01', '2027-01-09')).status).toBe(400);
  });

  test('TC-05 overlapping dates conflict, back-to-back dates do not', async () => {
    expect((await book(borrower, '2027-02-01', '2027-02-04')).status).toBe(201);
    expect((await book(borrower, '2027-02-03', '2027-02-05')).status).toBe(409);
    expect((await book(borrower, '2027-02-04', '2027-02-06')).status).toBe(201);
  });

  test('TC-05 two simultaneous requests give one 201 and one 409', async () => {
    const other = await ctx.resident('Other');
    const results = await Promise.all([
      book(borrower, '2027-03-01', '2027-03-03'),
      book(other, '2027-03-02', '2027-03-04'),
    ]);
    expect(results.map((r) => r.status).sort()).toEqual([201, 409]);
  });

  test('invalid input is rejected', async () => {
    expect((await book(borrower, 'tomorrow', '2027-01-02')).status).toBe(400);
    expect((await book(borrower, '2027-01-01', '2027-01-02', { $ne: null })).status).toBe(400);
    expect((await book(borrower, '2027-01-01', '2027-01-02', 'missing')).status).toBe(404);
    expect((await book(owner, '2027-01-01', '2027-01-02')).status).toBe(400);
  });

  test('owner approves or rejects; house number and PIN go to the borrower only after approval', async () => {
    const created = (await book(borrower, '2027-04-01', '2027-04-03')).body;
    const before = await ctx.api.get(`/api/bookings/${created.id}`).set('Authorization', borrower.auth);
    expect(before.body.houseNumber).toBeUndefined();
    const notOwner = await ctx.api.post(`/api/bookings/${created.id}/approve`).set('Authorization', borrower.auth);
    expect(notOwner.status).toBe(403);
    const approved = await ctx.api.post(`/api/bookings/${created.id}/approve`).set('Authorization', owner.auth);
    expect(approved.body.status).toBe('Approved');
    expect(approved.body.pin).toBeUndefined();
    const after = await ctx.api.get(`/api/bookings/${created.id}`).set('Authorization', borrower.auth);
    expect(after.body.houseNumber).toBe('D-7');
    expect(after.body.pin).toMatch(/^\d{4}$/);
    const again = await ctx.api.post(`/api/bookings/${created.id}/reject`).set('Authorization', owner.auth);
    expect(again.status).toBe(409);
  });

  test('rejected booking and access rules', async () => {
    const created = (await book(borrower, '2027-05-01', '2027-05-02')).body;
    const stranger = await ctx.resident('Stranger');
    expect((await ctx.api.get(`/api/bookings/${created.id}`).set('Authorization', stranger.auth)).status).toBe(403);
    const rejected = await ctx.api.post(`/api/bookings/${created.id}/reject`).set('Authorization', owner.auth);
    expect(rejected.body.status).toBe('Rejected');
    expect((await book(borrower, '2027-05-01', '2027-05-02')).status).toBe(201);
    expect((await ctx.api.get('/api/bookings/none').set('Authorization', owner.auth)).status).toBe(404);
  });
});
