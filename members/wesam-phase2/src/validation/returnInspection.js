'use strict';

// F6 Return Inspection validation (owner: Wesam Al Naimat, CR-05, QO-07).
// Every return records a condition and a 1-5 rating; damage needs a note.
const CONDITIONS = ['Good', 'Damaged'];
const MAX_NOTE = 500;

function hasNote(note) {
  return typeof note === 'string' && note.trim().length > 0;
}

function checkCondition({ condition }) {
  return CONDITIONS.includes(condition) ? null : `must be one of ${CONDITIONS.join(', ')}`;
}

function checkRating({ rating }) {
  return Number.isInteger(rating) && rating >= 1 && rating <= 5 ? null : 'must be a whole number from 1 to 5';
}

function checkNote({ condition, note }) {
  if (note !== undefined && (typeof note !== 'string' || note.length > MAX_NOTE)) {
    return `must be text of up to ${MAX_NOTE} characters`;
  }
  if (condition === 'Damaged' && !hasNote(note)) {
    return 'is required when the tool is damaged';
  }
  return null;
}

const CHECKS = [['condition', checkCondition], ['rating', checkRating], ['note', checkNote]];

function validateReturn(body) {
  const input = body && typeof body === 'object' ? body : {};
  const errors = CHECKS
    .map(([field, check]) => ({ field, message: check(input) }))
    .filter((e) => e.message !== null);
  const value = { condition: input.condition, rating: input.rating };
  if (hasNote(input.note)) {
    value.note = input.note.trim();
  }
  return { errors, value };
}

module.exports = { validateReturn, CONDITIONS };
