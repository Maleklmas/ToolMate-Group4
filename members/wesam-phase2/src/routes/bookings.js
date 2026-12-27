'use strict';

const express = require('express');
const { randomInt } = require('node:crypto');
const asyncHandler = require('../asyncHandler');
const { badRequest, forbidden, notFound, conflict, locked } = require('../errors');
const { bookingView } = require('../views');
const rules = require('../services/bookingRules');

// F4 Booking (baseline, owner: Abdullah Ismail) and
// F5 PIN Handover (baseline, owner: Malik Sari).
const MAX_PIN_ATTEMPTS = 3;

async function loadBooking(store, id) {
  const booking = await store.bookings.findOne({ id });
  if (!booking) {
    throw notFound('Booking not found');
  }
  return booking;
}

function requireOwner(booking, user) {
  if (booking.ownerId !== user.id) {
    throw forbidden('Only the tool owner can do this');
  }
}

function requireStatus(booking, status) {
  if (booking.status !== status) {
    throw conflict(`Booking must be ${status}, it is ${booking.status}`);
  }
}

async function createBooking(store, user, body) {
  const { toolId, startDate, endDate } = body || {};
  const days = rules.bookingDays(startDate, endDate);
  if (!rules.isValidLength(days)) {
    throw badRequest(`A booking must last ${rules.MIN_DAYS} to ${rules.MAX_DAYS} days`);
  }
  if (typeof toolId !== 'string') {
    throw badRequest('toolId is required');
  }
  const tool = await store.tools.findOne({ id: toolId });
  if (!tool) {
    throw notFound('Tool not found');
  }
  if (tool.ownerId === user.id) {
    throw badRequest('You cannot book your own tool');
  }
  const existing = await store.bookings.find({ toolId });
  if (rules.hasConflict(existing, { startDate, endDate })) {
    throw conflict('The tool is already booked for these dates');
  }
  return store.bookings.insertOne({
    toolId,
    ownerId: tool.ownerId,
    borrowerId: user.id,
    startDate,
    endDate,
    days,
    status: 'Pending',
    pinAttempts: 0,
  });
}

async function detailsFor(store, booking, user) {
  const view = bookingView(booking);
  const isBorrower = booking.borrowerId === user.id;
  if (isBorrower && booking.status === 'Approved') {
    const owner = await store.users.findOne({ id: booking.ownerId });
    view.houseNumber = owner.houseNumber;
    view.pin = booking.pin;
  }
  return view;
}

async function handover(store, booking, pin) {
  if (booking.pinAttempts >= MAX_PIN_ATTEMPTS) {
    throw locked('Handover is locked after 3 wrong PINs');
  }
  if (typeof pin === 'string' && pin === booking.pin) {
    await store.tools.updateOne({ id: booking.toolId }, { status: 'OnLoan' });
    return store.bookings.updateOne({ id: booking.id }, { status: 'CheckedOut' });
  }
  const attempts = booking.pinAttempts + 1;
  await store.bookings.updateOne({ id: booking.id }, { pinAttempts: attempts });
  if (attempts >= MAX_PIN_ATTEMPTS) {
    throw locked('Handover is locked after 3 wrong PINs');
  }
  throw badRequest('Wrong PIN', { attemptsLeft: MAX_PIN_ATTEMPTS - attempts });
}

function bookingsRouter(store) {
  const router = express.Router();
  const withLock = rules.createKeyedLock();

  router.post('/', asyncHandler(async (req, res) => {
    const toolId = req.body && req.body.toolId;
    const booking = await withLock(String(toolId), () => createBooking(store, req.user, req.body));
    res.status(201).json(bookingView(booking));
  }));

  router.get('/:id', asyncHandler(async (req, res) => {
    const booking = await loadBooking(store, req.params.id);
    if (![booking.ownerId, booking.borrowerId].includes(req.user.id)) {
      throw forbidden('Only the owner or borrower can view this booking');
    }
    res.json(await detailsFor(store, booking, req.user));
  }));

  router.post('/:id/approve', asyncHandler(async (req, res) => {
    const booking = await loadBooking(store, req.params.id);
    requireOwner(booking, req.user);
    requireStatus(booking, 'Pending');
    const pin = String(randomInt(0, 10000)).padStart(4, '0');
    const updated = await store.bookings.updateOne({ id: booking.id }, { status: 'Approved', pin });
    res.json(bookingView(updated));
  }));

  router.post('/:id/reject', asyncHandler(async (req, res) => {
    const booking = await loadBooking(store, req.params.id);
    requireOwner(booking, req.user);
    requireStatus(booking, 'Pending');
    const updated = await store.bookings.updateOne({ id: booking.id }, { status: 'Rejected' });
    res.json(bookingView(updated));
  }));

  router.post('/:id/handover', asyncHandler(async (req, res) => {
    const booking = await loadBooking(store, req.params.id);
    requireOwner(booking, req.user);
    requireStatus(booking, 'Approved');
    const updated = await handover(store, booking, req.body && req.body.pin);
    res.json(bookingView(updated));
  }));

  return router;
}

module.exports = bookingsRouter;
