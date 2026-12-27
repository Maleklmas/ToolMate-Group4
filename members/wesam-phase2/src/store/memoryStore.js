'use strict';

const { randomUUID } = require('node:crypto');

// In-memory test double of the MongoDB collection API used by the app
// (SQA plan 7.2). Filters are equality-only, as required by section 8.
function matches(doc, filter) {
  return Object.keys(filter).every((key) => doc[key] === filter[key]);
}

function clone(doc) {
  return doc ? structuredClone(doc) : null;
}

function createCollection() {
  const docs = new Map();
  return {
    async insertOne(doc) {
      const id = doc.id || randomUUID();
      docs.set(id, clone({ ...doc, id }));
      return clone(docs.get(id));
    },
    async findOne(filter) {
      for (const doc of docs.values()) {
        if (matches(doc, filter)) {
          return clone(doc);
        }
      }
      return null;
    },
    async find(filter = {}) {
      return [...docs.values()].filter((doc) => matches(doc, filter)).map(clone);
    },
    async updateOne(filter, changes) {
      const current = await this.findOne(filter);
      if (!current) {
        return null;
      }
      const updated = { ...current, ...changes, id: current.id };
      docs.set(current.id, clone(updated));
      return clone(updated);
    },
    async deleteOne(filter) {
      const current = await this.findOne(filter);
      if (!current) {
        return false;
      }
      return docs.delete(current.id);
    },
  };
}

function createMemoryStore() {
  return {
    users: createCollection(),
    tools: createCollection(),
    bookings: createCollection(),
  };
}

module.exports = { createMemoryStore };
