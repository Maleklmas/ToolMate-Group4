'use strict';

class HttpError extends Error {
  constructor(status, error, message, details) {
    super(message);
    this.status = status;
    this.error = error;
    this.details = details;
  }
}

const badRequest = (message, details) => new HttpError(400, 'BadRequest', message, details);
const unauthorized = (message) => new HttpError(401, 'Unauthorized', message);
const forbidden = (message) => new HttpError(403, 'Forbidden', message);
const notFound = (message) => new HttpError(404, 'NotFound', message);
const conflict = (message) => new HttpError(409, 'Conflict', message);
const locked = (message) => new HttpError(423, 'Locked', message);

function notFoundHandler(req, res) {
  res.status(404).json({ error: 'NotFound', message: 'Route not found' });
}

// Express recognises an error handler by its four parameters.
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  if (err instanceof HttpError) {
    const body = { error: err.error, message: err.message };
    if (err.details) {
      Object.assign(body, err.details);
    }
    return res.status(err.status).json(body);
  }
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'BadRequest', message: 'Malformed JSON body' });
  }
  return res.status(500).json({ error: 'InternalError', message: 'Unexpected server error' });
}

module.exports = {
  HttpError,
  badRequest,
  unauthorized,
  forbidden,
  notFound,
  conflict,
  locked,
  notFoundHandler,
  errorHandler,
};
