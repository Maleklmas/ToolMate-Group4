'use strict';

const { randomUUID } = require('node:crypto');
const { MongoClient } = require('mongodb');

// MongoDB adapter with the same API as memoryStore. Exercised by the
// Compose stack health checks rather than unit tests (risk QR-13).
function strip(doc) {
  if (!doc) {
    return null;
  }
  const rest = { ...doc };
  delete rest._id;
  return rest;
}

function wrap(collection) {
  return {
    async insertOne(doc) {
      const stored = { ...doc, id: doc.id || randomUUID() };
      await collection.insertOne({ ...stored });
      return stored;
    },
    async findOne(filter) {
      return strip(await collection.findOne(filter));
    },
    async find(filter = {}) {
      const docs = await collection.find(filter).toArray();
      return docs.map(strip);
    },
    async updateOne(filter, changes) {
      const result = await collection.findOneAndUpdate(
        filter,
        { $set: changes },
        { returnDocument: 'after' },
      );
      return strip(result);
    },
    async deleteOne(filter) {
      const result = await collection.deleteOne(filter);
      return result.deletedCount === 1;
    },
  };
}

async function createMongoStore(uri) {
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db();
  return {
    client,
    users: wrap(db.collection('users')),
    tools: wrap(db.collection('tools')),
    bookings: wrap(db.collection('bookings')),
  };
}

module.exports = { createMongoStore };
