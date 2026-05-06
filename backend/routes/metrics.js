const router = require('express').Router();
const { getAll } = require('../models/demoMetric');

router.get('/', (req, res) => {
  try {
    const metrics = getAll(req.app.locals.db);
    res.json({ data: metrics });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch metrics' });
  }
});

module.exports = router;
