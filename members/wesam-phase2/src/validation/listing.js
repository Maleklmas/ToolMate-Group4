'use strict';

// F2 Tool Listing validation (owner: Wesam Al Naimat, CR-04, QO-06).
// Every field is type-checked, so request values can never be query
// operators such as { "$gt": "" } (QR-10, CWE-943).
const MAX_DEPOSIT = 10000;

const FIELDS = {
  name: { required: true, check: (v) => isText(v, 80), message: 'must be text of 1-80 characters' },
  category: { required: true, check: (v) => isText(v, 40), message: 'must be text of 1-40 characters' },
  deposit: { required: true, check: isDeposit, message: `must be a number from 0 to ${MAX_DEPOSIT}` },
  description: { required: false, check: (v) => typeof v === 'string' && v.length <= 500, message: 'must be text of up to 500 characters' },
};

function isText(value, max) {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= max;
}

function isDeposit(value) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= MAX_DEPOSIT;
}

function clean(value) {
  return typeof value === 'string' ? value.trim() : value;
}

// Returns { errors, value }. With partial = true (edit), missing fields are
// allowed but any field that is sent must still be valid.
function validateListing(body, { partial = false } = {}) {
  const input = body && typeof body === 'object' ? body : {};
  const errors = [];
  const value = {};
  for (const [field, rule] of Object.entries(FIELDS)) {
    const present = input[field] !== undefined;
    if (!present) {
      if (rule.required && !partial) {
        errors.push({ field, message: 'is required' });
      }
      continue;
    }
    if (rule.check(input[field])) {
      value[field] = clean(input[field]);
    } else {
      errors.push({ field, message: rule.message });
    }
  }
  return { errors, value };
}

module.exports = { validateListing, MAX_DEPOSIT };
