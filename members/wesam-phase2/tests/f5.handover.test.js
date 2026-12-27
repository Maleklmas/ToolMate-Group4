'use strict';

const { setup } = require('./helpers');

describe('F5 PIN Handover (baseline)', () => {
  let ctx;
  let owner;
  let borrower;
  let booking;

  const handover = (pin, who = owner) => ctx.api.post(`/api/bookings/${booking.id}/handover`)
    .set('Authorization', who.auth).send({ pin });

  beforeEach(async () => {
    ctx = await setup();
    owner = await ctx.resident('Owner');
    borrower = await ctx.resident('Borrower');
    const tool = await ctx.seedTool(owner);
    booking = (await ctx.api.post('/api/bookings').set('Authorization', borrower.auth)
      .send({ toolId: tool.id, startDate: '2027-01-01', endDate: '2027-01-03' })).body;
    await ctx.api.post(`/api/bookings/${booking.id}/approve`).set('Authorization', owner.auth);
    booking.pin = (await ctx.api.get(`/api/bookings/${booking.id}`).set('Authorization', borrower.auth)).body.pin;
  });

  const wrongPin = () => (booking.pin === '0000' ? '1111' : '0000');

  test('TC-07 three wrong PINs lock the handover, even for the right PIN', async () => {
    const first = await handover(wrongPin());
    expect(first.status).toBe(400);
    expect(first.body.attemptsLeft).toBe(2);
    expect((await handover(wrongPin())).status).toBe(400);
    expect((await handover(wrongPin())).status).toBe(423);
    expect((await handover(booking.pin)).status).toBe(423);
  });

  test('the right PIN checks the tool out', async () => {
    const res = await handover(booking.pin);
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('CheckedOut');
    const tool = await ctx.store.tools.findOne({ id: booking.toolId });
    expect(tool.status).toBe('OnLoan');
  });

  test('only the owner can confirm the handover', async () => {
    expect((await handover(booking.pin, borrower)).status).toBe(403);
  });
});
