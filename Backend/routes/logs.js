const express = require('express');
const router = express.Router();
const InterfaceLog = require('../models/InterfaceLog.js');

// Utility to build filter object from query params
function buildFilters(query) {
  const filters = {};

  if (query.interfaceName) filters.interfaceName = { $regex: query.interfaceName, $options: 'i' };
  if (query.integrationKey) filters.integrationKey = { $regex: query.integrationKey, $options: 'i' };
  if (query.status) filters.status = query.status;

  if (query.start || query.end) {
    filters.timestamp = {};
    if (query.start) filters.timestamp.$gte = new Date(query.start);
    if (query.end) filters.timestamp.$lte = new Date(query.end);
  }

  return filters;
}

// GET /api/logs/metrics?start=&end=
// GET /api/logs/metrics?start=&end=
// GET /api/logs/metrics?start=&end=
router.get('/metrics', async (req, res) => {
  try {
    const { start, end } = req.query;
    const match = buildFilters({ start, end });

    // Aggregation to get counts per status
    const stats = await InterfaceLog.aggregate([
      { $match: match },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    const totals = { SUCCESS: 0, WARNING: 0, ERROR: 0, CRITICAL: 0 };
    stats.forEach(s => {
      if (totals.hasOwnProperty(s._id)) {
        totals[s._id] = s.count;
      }
    });

    const totalCount = Object.values(totals).reduce((a, b) => a + b, 0);

    // Aggregation for timeseries (group by day + status)
    const timeseries = await InterfaceLog.aggregate([
      { $match: match },
      {
        $group: {
          _id: {
            day: { $dateToString: { format: "%Y-%m-%d", date: "$timestamp" } },
            status: "$status"
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id.day": 1 } }
    ]);

    res.json({ totals, totalCount, timeseries });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});




// GET /api/logs?limit=&cursor=&start=&end=&status=&interfaceName=&integrationKey=
router.get('/', async (req, res) => {
  try {
    const { limit = 50, cursor, start, end, status, interfaceName, integrationKey } = req.query;
    const filters = buildFilters({ start, end, status, interfaceName, integrationKey });

    // Cursor-based pagination: if cursor provided, fetch records with timestamp < cursor
    if (cursor) filters.timestamp = Object.assign(filters.timestamp || {}, { $lt: new Date(cursor) });

    const docs = await InterfaceLog.find(filters)
      .sort({ timestamp: -1 })
      .limit(Number(limit) + 1) // fetch one extra to know if there's next
      .lean();

    let nextCursor = null;
    if (docs.length > Number(limit)) {
      const last = docs[Number(limit) - 1];
      nextCursor = last.timestamp.toISOString();
      docs.splice(Number(limit));
    }

    res.json({ data: docs, nextCursor });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;