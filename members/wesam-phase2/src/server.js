'use strict';

const { createApp } = require('./app');
const { createMongoStore } = require('./store/mongoStore');

// Start-up wiring only; covered by the Compose health checks (QR-13).
async function ensureAdmin(store) {
  const token = process.env.ADMIN_TOKEN;
  if (!token) {
    return;
  }
  const existing = await store.users.findOne({ role: 'admin' });
  if (!existing) {
    await store.users.insertOne({
      name: 'Neighbourhood admin', houseNumber: 'Office', status: 'Verified', role: 'admin', token,
    });
  }
}

async function main() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/toolmate';
  const port = Number(process.env.PORT) || 3000;
  const store = await createMongoStore(uri);
  await ensureAdmin(store);
  createApp({ store }).listen(port, () => {
    console.log(`ToolMate API listening on port ${port}`);
  });
}

main().catch((err) => {
  console.error('Failed to start ToolMate API:', err.message);
  process.exit(1);
});
