'use strict';

const rules = require('../../src/services/bookingRules');
const { createMemoryStore } = require('../../src/store/memoryStore');

describe('booking rules (unit)', () => {
  test.each([
    ['2027-01-01', '2027-01-01', 0],
    ['2027-01-01', '2027-01-02', 1],
    ['2027-01-01', '2027-01-08', 7],
    ['2027-01-01', '2027-01-09', 8],
    ['2027-02-30', '2027-03-01', null],
    [42, '2027-03-01', null],
  ])('bookingDays(%p, %p) = %p', (start, end, expected) => {
    const days = rules.bookingDays(start, end);
    if (expected === null) {
      expect(rules.isValidLength(days)).toBe(false);
    } else {
      expect(days).toBe(expected);
    }
  });

  test('hasConflict ignores rejected and completed bookings', () => {
    const requested = { startDate: '2027-01-02', endDate: '2027-01-04' };
    const existing = [
      { status: 'Rejected', startDate: '2027-01-01', endDate: '2027-01-05' },
      { status: 'Completed', startDate: '2027-01-01', endDate: '2027-01-05' },
    ];
    expect(rules.hasConflict(existing, requested)).toBe(false);
    existing.push({ status: 'Approved', startDate: '2027-01-03', endDate: '2027-01-06' });
    expect(rules.hasConflict(existing, requested)).toBe(true);
  });

  test('keyed lock runs tasks for the same key one at a time', async () => {
    const withLock = rules.createKeyedLock();
    const order = [];
    const slow = withLock('t', async () => {
      await new Promise((r) => setTimeout(r, 20));
      order.push('first');
    });
    const fast = withLock('t', async () => { order.push('second'); });
    await Promise.all([slow, fast]);
    expect(order).toEqual(['first', 'second']);
  });

  test('keyed lock releases after a failing task', async () => {
    const withLock = rules.createKeyedLock();
    await expect(withLock('k', async () => { throw new Error('x'); })).rejects.toThrow('x');
    await expect(withLock('k', async () => 'ok')).resolves.toBe('ok');
  });
});

describe('memory store (unit)', () => {
  test('update and delete report missing documents', async () => {
    const { tools } = createMemoryStore();
    expect(await tools.updateOne({ id: 'x' }, { a: 1 })).toBeNull();
    expect(await tools.deleteOne({ id: 'x' })).toBe(false);
    const doc = await tools.insertOne({ name: 'Saw' });
    expect(await tools.deleteOne({ id: doc.id })).toBe(true);
    expect(await tools.find()).toEqual([]);
  });
});
