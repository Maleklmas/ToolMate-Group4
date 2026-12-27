'use strict';

const { setup } = require('./helpers');

describe('F3 Catalog Search (baseline)', () => {
  let ctx;
  let owner;
  beforeEach(async () => {
    ctx = await setup();
    owner = await ctx.resident('Owner', { houseNumber: 'C-99' });
  });

  test('TC-06 public search and detail never return houseNumber', async () => {
    const tool = await ctx.seedTool(owner, { houseNumber: 'C-99' });
    const list = await ctx.api.get('/api/tools');
    expect(list.status).toBe(200);
    expect(list.body.count).toBe(1);
    expect(JSON.stringify(list.body)).not.toContain('C-99');
    const detail = await ctx.api.get(`/api/tools/${tool.id}`);
    expect(detail.status).toBe(200);
    expect(detail.body.houseNumber).toBeUndefined();
  });

  test('filters by text and category', async () => {
    await ctx.seedTool(owner, { name: 'Ladder', category: 'Garden', description: undefined });
    await ctx.seedTool(owner, { name: 'Hammer drill', category: 'Power tools' });
    expect((await ctx.api.get('/api/tools?q=ladder')).body.count).toBe(1);
    expect((await ctx.api.get('/api/tools?q=batteries')).body.count).toBe(1);
    expect((await ctx.api.get('/api/tools?category=Garden')).body.count).toBe(1);
    expect((await ctx.api.get('/api/tools?q=saw')).body.count).toBe(0);
  });

  test('unknown tool returns 404', async () => {
    expect((await ctx.api.get('/api/tools/unknown')).status).toBe(404);
  });

  test('TC-09 P95 search latency is 500 ms or less with 200 listings', async () => {
    for (let i = 0; i < 200; i += 1) {
      await ctx.seedTool(owner, { name: `Tool ${i}`, category: i % 2 ? 'Garden' : 'Power tools' });
    }
    const timings = [];
    for (let i = 0; i < 40; i += 1) {
      const started = process.hrtime.bigint();
      const res = await ctx.api.get(`/api/tools?q=tool ${i}&category=Garden`);
      timings.push(Number(process.hrtime.bigint() - started) / 1e6);
      expect(res.status).toBe(200);
    }
    timings.sort((a, b) => a - b);
    const p95 = timings[Math.ceil(timings.length * 0.95) - 1];
    expect(p95).toBeLessThanOrEqual(500);
  });
});
