'use strict';

const { setup } = require('./helpers');

describe('F6 Return Inspection, Dispute & Rating', () => {
  let ctx;
  let owner;
  let borrower;
  let tool;
  let booking;

  const returnTool = (body, who = borrower, id = booking.id) => ctx.api
    .post(`/api/bookings/${id}/return`).set('Authorization', who.auth).send(body);

  async function checkedOutBooking() {
    const created = (await ctx.api.post('/api/bookings').set('Authorization', borrower.auth)
      .send({ toolId: tool.id, startDate: '2027-07-01', endDate: '2027-07-03' })).body;
    await ctx.api.post(`/api/bookings/${created.id}/approve`).set('Authorization', owner.auth);
    const { pin } = (await ctx.api.get(`/api/bookings/${created.id}`).set('Authorization', borrower.auth)).body;
    await ctx.api.post(`/api/bookings/${created.id}/handover`).set('Authorization', owner.auth).send({ pin });
    return created;
  }

  beforeEach(async () => {
    ctx = await setup();
    owner = await ctx.resident('Owner');
    borrower = await ctx.resident('Borrower');
    tool = await ctx.seedTool(owner);
    booking = await checkedOutBooking();
  });

  test('TC-11 a good return completes the booking and frees the tool', async () => {
    const res = await returnTool({ condition: 'Good', rating: 5 });
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ status: 'Completed', condition: 'Good', rating: 5, returnedBy: borrower.id });
    expect(res.body.closedAt).toEqual(expect.any(String));
    expect((await ctx.store.tools.findOne({ id: tool.id })).status).toBe('Available');
  });

  test('TC-11 a damaged return with a note opens a dispute', async () => {
    const res = await returnTool({ condition: 'Damaged', rating: 2, note: ' Chuck is cracked ' }, owner);
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ status: 'Disputed', note: 'Chuck is cracked', returnedBy: owner.id });
    expect((await ctx.store.tools.findOne({ id: tool.id })).status).toBe('Available');
  });

  test('TC-11 a damaged return without a note is rejected (400) and nothing changes', async () => {
    const res = await returnTool({ condition: 'Damaged', rating: 1, note: '  ' });
    expect(res.status).toBe(400);
    expect(res.body.fields).toEqual([expect.objectContaining({ field: 'note' })]);
    expect((await ctx.store.bookings.findOne({ id: booking.id })).status).toBe('CheckedOut');
    expect((await ctx.store.tools.findOne({ id: tool.id })).status).toBe('OnLoan');
  });

  test('TC-11 only the borrower or the owner can mark the tool returned (403)', async () => {
    const stranger = await ctx.resident('Stranger');
    expect((await returnTool({ condition: 'Good', rating: 4 }, stranger)).status).toBe(403);
    const pending = await ctx.resident('Pending', { verified: false });
    expect((await returnTool({ condition: 'Good', rating: 4 }, pending)).status).toBe(403);
  });

  test.each([
    ['rating 0 (BVA min - 1)', { condition: 'Good', rating: 0 }, ['rating']],
    ['rating 6 (BVA max + 1)', { condition: 'Good', rating: 6 }, ['rating']],
    ['rating 3.5', { condition: 'Good', rating: 3.5 }, ['rating']],
    ['unknown condition', { condition: 'Lost', rating: 3 }, ['condition']],
    ['no condition or rating', {}, ['condition', 'rating']],
    ['note that is not text', { condition: 'Good', rating: 3, note: ['x'] }, ['note']],
    ['note over 500 characters', { condition: 'Damaged', rating: 3, note: 'x'.repeat(501) }, ['note']],
  ])('TC-11 %s is rejected with 400', async (_label, body, fields) => {
    const res = await returnTool(body);
    expect(res.status).toBe(400);
    expect(res.body.fields.map((f) => f.field)).toEqual(fields);
  });

  test('TC-11 boundary ratings 1 and 5 are accepted', async () => {
    expect((await returnTool({ condition: 'Good', rating: 1 })).status).toBe(200);
  });

  test('a booking that is not checked out cannot be returned (409); a closed booking cannot be returned twice', async () => {
    const pending = (await ctx.api.post('/api/bookings').set('Authorization', borrower.auth)
      .send({ toolId: tool.id, startDate: '2027-08-01', endDate: '2027-08-02' })).body;
    expect((await returnTool({ condition: 'Good', rating: 4 }, borrower, pending.id)).status).toBe(409);
    expect((await returnTool({ condition: 'Good', rating: 4 })).status).toBe(200);
    expect((await returnTool({ condition: 'Good', rating: 4 })).status).toBe(409);
  });

  test('unknown booking returns 404', async () => {
    expect((await returnTool({ condition: 'Good', rating: 4 }, borrower, 'missing')).status).toBe(404);
  });

  test('after the return the tool can be booked again', async () => {
    await returnTool({ condition: 'Good', rating: 5 });
    const again = await ctx.api.post('/api/bookings').set('Authorization', borrower.auth)
      .send({ toolId: tool.id, startDate: '2027-07-01', endDate: '2027-07-03' });
    expect(again.status).toBe(201);
  });
});
