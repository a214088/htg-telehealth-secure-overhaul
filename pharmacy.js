// SECURE REFACTORED: Flaw 6 Fixed - Strict CORS Allowlist + JWT Auth & Doctor Role Check
const express = require('express');
const cors = require('cors');
const router = express.Router();

const corsOptions = {
  origin: process.env.ALLOWED_ORIGIN || 'https://portal.healthtechglobal.com',
  methods: ['POST']
};

router.post('/api/v1/external/pharmacy', cors(corsOptions), authenticateToken, async (req, res) => {
  if (req.user.role !== 'doctor') {
    return res.status(403).json({ error: 'Only authorized doctors can submit pharmacy orders.' });
  }
  const order = await pharmacyClient.submitOrder(req.body);
  res.status(201).json(order);
});

module.exports = router;
