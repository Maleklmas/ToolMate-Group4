'use strict';

const express = require('express');
const { authenticate, requireVerified } = require('./middleware/auth');
const { notFoundHandler, errorHandler } = require('./errors');
const usersRouter = require('./routes/users');
const catalogRouter = require('./routes/catalog');
const listingsRouter = require('./routes/listings');
const bookingsRouter = require('./routes/bookings');
const returnsRouter = require('./routes/returns');

function createApp({ store }) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '20kb' }));

  app.get('/health', (req, res) => res.json({ status: 'ok' }));

  const verified = [authenticate(store), requireVerified];
  app.use('/api/users', usersRouter(store));
  app.use('/api/tools', listingsRouter(store, verified));
  app.use('/api/tools', catalogRouter(store));
  app.use('/api/bookings/:id/return', verified, returnsRouter(store));
  app.use('/api/bookings', verified, bookingsRouter(store));

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}

module.exports = { createApp };
