// VULNERABLE BASELINE: Flaw 5 - Hardcoded Secrets & Verbose Stack Trace Leaks
const { Pool } = require('pg');
const pool = new Pool({
  connectionString: 'postgres://htg_admin:Pr0d_P@ss_2026!@10.0.4.12:5432/htg_ehr'
});

function errorHandler(err, req, res, next) {
  res.status(500).json({ message: err.message, stack: err.stack });
}

module.exports = { pool, errorHandler };
