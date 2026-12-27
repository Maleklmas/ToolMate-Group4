'use strict';

const request = require('supertest');
const { createApp } = require('../src/app');
const { createMemoryStore } = require('../src/store/memoryStore');

const ADMIN_TOKEN = 'admin-test-token';

async function setup() {
  const store = createMemoryStore();
  await store.users.insertOne({
    name: 'Admin', houseNumber: 'Office', status: 'Verified', role: 'admin', token: ADMIN_TOKEN,
  });
  const app = createApp({ store });
  const api = request(app);

  async function resident(name, { verified = true, houseNumber = 'A-12' } = {}) {
    const res = await api.post('/api/users/register').send({ name, houseNumber });
    if (verified) {
      await api.post(`/api/users/${res.body.id}/verify`).set('Authorization', `Bearer ${ADMIN_TOKEN}`);
    }
    return { id: res.body.id, token: res.body.token, auth: `Bearer ${res.body.token}` };
  }

  async function seedTool(owner, fields = {}) {
    return store.tools.insertOne({
      name: 'Cordless drill',
      category: 'Power tools',
      deposit: 20,
      description: '18V drill with two batteries',
      status: 'Available',
      ownerId: owner.id,
      ...fields,
    });
  }

  return { store, app, api, resident, seedTool };
}

module.exports = { setup, ADMIN_TOKEN };
