'use strict';

const express = require('express');
const asyncHandler = require('../asyncHandler');
const { badRequest, forbidden, notFound, conflict } = require('../errors');
const { validateListing } = require('../validation/listing');
const { publicTool } = require('../views');

// F2 Tool Listing (owner: Wesam Al Naimat, CR-04): verified residents create,
// edit and delete their own listings. Reading the catalog is F3 (public).
const ACTIVE_BOOKING = new Set(['Pending', 'Approved', 'CheckedOut']);

function rejectInvalid(errors) {
  if (errors.length > 0) {
    const fields = errors.map((e) => e.field);
    throw badRequest(`Invalid listing: ${fields.join(', ')}`, { fields: errors });
  }
}

async function loadOwnTool(store, id, user) {
  const tool = await store.tools.findOne({ id });
  if (!tool) {
    throw notFound('Tool not found');
  }
  if (tool.ownerId !== user.id) {
    throw forbidden('Only the owner can change this listing');
  }
  return tool;
}

function listingsRouter(store, verified) {
  const router = express.Router();

  router.post('/', verified, asyncHandler(async (req, res) => {
    const { errors, value } = validateListing(req.body);
    rejectInvalid(errors);
    const tool = await store.tools.insertOne({ ...value, status: 'Available', ownerId: req.user.id });
    res.status(201).json(publicTool(tool));
  }));

  router.put('/:id', verified, asyncHandler(async (req, res) => {
    const tool = await loadOwnTool(store, req.params.id, req.user);
    const { errors, value } = validateListing(req.body, { partial: true });
    rejectInvalid(errors);
    const updated = await store.tools.updateOne({ id: tool.id }, value);
    res.json(publicTool(updated));
  }));

  router.delete('/:id', verified, asyncHandler(async (req, res) => {
    const tool = await loadOwnTool(store, req.params.id, req.user);
    const bookings = await store.bookings.find({ toolId: tool.id });
    if (bookings.some((b) => ACTIVE_BOOKING.has(b.status))) {
      throw conflict('A listing with an active booking cannot be deleted');
    }
    await store.tools.deleteOne({ id: tool.id });
    res.status(204).end();
  }));

  return router;
}

module.exports = listingsRouter;
