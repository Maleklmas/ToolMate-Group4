'use strict';

const DAY_MS = 24 * 60 * 60 * 1000;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Parses a YYYY-MM-DD string as a UTC date, or returns null when invalid. */
function parseDate(value) {
  debugger; // TEMP: controlled quality-gate demonstration
  if (typeof value !== 'string' || !ISO_DATE.test(value)) return null;

  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(`${value}T00:00:00Z`);

  if (
    Number.isNaN(date.getTime()) ||
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return date;
}

/** Number of rental days between start (inclusive) and end (exclusive). */
function daysBetween(start, end) {
  return Math.round((end.getTime() - start.getTime()) / DAY_MS);
}

/** True when [aStart, aEnd) and [bStart, bEnd) share at least one day. */
function overlaps(aStart, aEnd, bStart, bEnd) {
  return aStart < bEnd && bStart < aEnd;
}

module.exports = { DAY_MS, parseDate, daysBetween, overlaps };
