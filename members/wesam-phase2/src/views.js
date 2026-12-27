'use strict';

// Allow-list views: only the listed fields ever leave the API (QR-02).
const PUBLIC_TOOL_FIELDS = ['id', 'name', 'category', 'deposit', 'description', 'status', 'ownerId'];

function pick(doc, fields) {
  const view = {};
  for (const field of fields) {
    if (doc[field] !== undefined) {
      view[field] = doc[field];
    }
  }
  return view;
}

function publicTool(tool) {
  return pick(tool, PUBLIC_TOOL_FIELDS);
}

const BOOKING_FIELDS = [
  'id', 'toolId', 'borrowerId', 'ownerId', 'startDate', 'endDate', 'days', 'status',
  'condition', 'rating', 'note', 'returnedBy', 'closedAt',
];

function bookingView(booking) {
  return pick(booking, BOOKING_FIELDS);
}

module.exports = { publicTool, bookingView, PUBLIC_TOOL_FIELDS };
