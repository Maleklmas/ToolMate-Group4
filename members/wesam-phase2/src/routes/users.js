'use strict';

const express = require('express');
const { randomBytes } = require('node:crypto');
const asyncHandler = require('../asyncHandler');
const { authenticate, requireAdmin } = require('../middleware/auth');
const { badRequest, notFound } = require('../errors');

// F1 Resident Verification (baseline, owner: Malik Sari).
function isText(value, max) {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= max;
}

function publicUser(user) {
  return { id: user.id, name: user.name, status: user.status, role: user.role };
}

function usersRouter(store) {
  const router = express.Router();

  router.post('/register', asyncHandler(async (req, res) => {
    const { name, houseNumber } = req.body || {};
    if (!isText(name, 80) || !isText(houseNumber, 20)) {
      throw badRequest('name and houseNumber are required text fields');
    }
    const token = randomBytes(24).toString('hex');
    const user = await store.users.insertOne({
      name: name.trim(),
      houseNumber: houseNumber.trim(),
      status: 'Pending',
      role: 'resident',
      token,
    });
    res.status(201).json({ ...publicUser(user), token });
  }));

  router.post('/:id/verify', authenticate(store), requireAdmin, asyncHandler(async (req, res) => {
    const user = await store.users.updateOne({ id: req.params.id }, { status: 'Verified' });
    if (!user) {
      throw notFound('User not found');
    }
    res.json(publicUser(user));
  }));

  return router;
}

module.exports = usersRouter;
