// SECURE REFACTORED: Flaw 5 Fixed - Environment Variables (.env) & Generic Error Handler
require('dotenv').config();
const crypto = require('crypto');
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

function errorHandler(err, req, res, next) {
  const refId = crypto.randomUUID().slice(0, 8);
  console.error(`[Error ${refId}]`, err.message);
  res.status(500).json({ error: 'An internal server error occurred.', referenceId: refId });
}

module.exports = { pool, errorHandler };
