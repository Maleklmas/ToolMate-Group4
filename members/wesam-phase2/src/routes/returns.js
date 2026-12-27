'use strict';

const express = require('express');
const asyncHandler = require('../asyncHandler');
const { badRequest, forbidden, notFound, conflict } = require('../errors');
const { validateReturn } = require('../validation/returnInspection');
const { bookingView } = require('../views');

// F6 Return Inspection, Dispute & Rating (owner: Wesam Al Naimat, CR-05).
// Only the borrower or the owner can mark a checked-out tool returned. The
// tool goes back to Available and the booking closes as Completed, or as
// Disputed when the tool came back damaged.
function returnsRouter(store) {
  const router = express.Router({ mergeParams: true });

  router.post('/', asyncHandler(async (req, res) => {
    const booking = await store.bookings.findOne({ id: req.params.id });
    if (!booking) {
      throw notFound('Booking not found');
    }
    if (![booking.borrowerId, booking.ownerId].includes(req.user.id)) {
      throw forbidden('Only the borrower or the owner can mark this tool returned');
    }
    if (booking.status !== 'CheckedOut') {
      throw conflict(`Only a checked-out booking can be returned, it is ${booking.status}`);
    }
    const { errors, value } = validateReturn(req.body);
    if (errors.length > 0) {
      throw badRequest(`Invalid return: ${errors.map((e) => e.field).join(', ')}`, { fields: errors });
    }
    const closed = await store.bookings.updateOne({ id: booking.id }, {
      ...value,
      status: value.condition === 'Damaged' ? 'Disputed' : 'Completed',
      returnedBy: req.user.id,
      closedAt: new Date().toISOString(),
    });
    await store.tools.updateOne({ id: booking.toolId }, { status: 'Available' });
    res.json(bookingView(closed));
  }));

  return router;
}

module.exports = returnsRouter;
