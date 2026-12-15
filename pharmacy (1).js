// VULNERABLE BASELINE: Flaw 6 - Unauthenticated API & Wildcard CORS (*)
const express = require('express');
const router = express.Router();

router.use('/api/v1/external/pharmacy', (req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  next();
});

router.post('/api/v1/external/pharmacy', async (req, res) => {
  const order = await pharmacyClient.submitOrder(req.body);
  res.status(201).json(order);
});

module.exports = router;
