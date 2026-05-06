const router = require('express').Router();
const { exists, create } = require('../models/waitlist');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/', (req, res) => {
  try {
    const { email } = req.body ?? {};

    if (!email || typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({ error: 'Email is required' });
    }

    const clean = email.trim().toLowerCase();
    if (!EMAIL_RE.test(clean)) {
      return res.status(400).json({ error: 'Please enter a valid email address' });
    }

    if (exists(req.app.locals.db, clean)) {
      return res.status(409).json({ error: "You're already on the waitlist!" });
    }

    const entry = create(req.app.locals.db, clean);
    res.status(201).json({
      data: entry,
      message: "You're on the list! We'll be in touch soon.",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to join waitlist' });
  }
});

module.exports = router;
