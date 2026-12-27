'use strict';

// F4 Booking & Conflict Engine rules (baseline, owner: Abdullah Ismail).
const DAY_MS = 24 * 60 * 60 * 1000;
const MIN_DAYS = 1;
const MAX_DAYS = 7;
const ACTIVE_STATUSES = new Set(['Pending', 'Approved', 'CheckedOut']);
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function parseDate(value) {
  if (typeof value !== 'string' || !DATE_PATTERN.test(value)) {
    return null;
  }
  const time = Date.parse(`${value}T00:00:00Z`);
  return Number.isNaN(time) ? null : time;
}

// endDate is exclusive: 2027-01-01 to 2027-01-02 is a 1-day booking.
function bookingDays(startDate, endDate) {
  const start = parseDate(startDate);
  const end = parseDate(endDate);
  if (start === null || end === null) {
    return null;
  }
  return Math.round((end - start) / DAY_MS);
}

function isValidLength(days) {
  return Number.isInteger(days) && days >= MIN_DAYS && days <= MAX_DAYS;
}

function overlaps(a, b) {
  return a.startDate < b.endDate && b.startDate < a.endDate;
}

function hasConflict(existing, requested) {
  return existing.some((booking) => ACTIVE_STATUSES.has(booking.status) && overlaps(booking, requested));
}

// Serialises work per key so two simultaneous requests for the same tool
// cannot both pass the overlap check (QR-01, CWE-362).
function createKeyedLock() {
  const tails = new Map();
  return async function withLock(key, task) {
    const previous = tails.get(key) || Promise.resolve();
    let release;
    const current = new Promise((resolve) => { release = resolve; });
    const tail = previous.then(() => current);
    tails.set(key, tail);
    await previous;
    try {
      return await task();
    } finally {
      release();
      if (tails.get(key) === tail) {
        tails.delete(key);
      }
    }
  };
}

module.exports = {
  MIN_DAYS,
  MAX_DAYS,
  bookingDays,
  isValidLength,
  hasConflict,
  createKeyedLock,
};
