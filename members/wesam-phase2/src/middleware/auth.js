'use strict';

const { unauthorized, forbidden } = require('../errors');

// F1 Resident Verification (baseline). Tokens are random values issued at
// registration and sent as "Authorization: Bearer <token>".
function readToken(req) {
  const header = req.get('authorization') || '';
  const [scheme, token] = header.split(' ');
  return scheme === 'Bearer' && token ? token : null;
}

function authenticate(store) {
  return async (req, res, next) => {
    try {
      const token = readToken(req);
      if (!token) {
        throw unauthorized('Missing bearer token');
      }
      const user = await store.users.findOne({ token });
      if (!user) {
        throw unauthorized('Invalid token');
      }
      req.user = user;
      next();
    } catch (err) {
      next(err);
    }
  };
}

function requireVerified(req, res, next) {
  if (req.user.status !== 'Verified') {
    return next(forbidden('Only verified residents can use this function'));
  }
  return next();
}

function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return next(forbidden('Admin role required'));
  }
  return next();
}

module.exports = { authenticate, requireVerified, requireAdmin };
