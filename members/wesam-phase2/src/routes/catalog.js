'use strict';

const express = require('express');
const asyncHandler = require('../asyncHandler');
const { notFound } = require('../errors');
const { publicTool } = require('../views');

// F3 Catalog Search (baseline, owner: Abdullah Ismail). Public, no login,
// and the owner's house number is never returned (TC-06, QO-02).
function textMatches(tool, q) {
  if (typeof q !== 'string' || q.length === 0) {
    return true;
  }
  const needle = q.toLowerCase();
  return tool.name.toLowerCase().includes(needle)
    || (tool.description || '').toLowerCase().includes(needle);
}

function catalogRouter(store) {
  const router = express.Router();

  router.get('/', asyncHandler(async (req, res) => {
    const filter = {};
    if (typeof req.query.category === 'string') {
      filter.category = req.query.category;
    }
    const tools = await store.tools.find(filter);
    const results = tools.filter((tool) => textMatches(tool, req.query.q)).map(publicTool);
    res.json({ count: results.length, tools: results });
  }));

  router.get('/:id', asyncHandler(async (req, res) => {
    const tool = await store.tools.findOne({ id: req.params.id });
    if (!tool) {
      throw notFound('Tool not found');
    }
    res.json(publicTool(tool));
  }));

  return router;
}

module.exports = catalogRouter;
