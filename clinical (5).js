// VULNERABLE BASELINE: Flaw 2 - Dynamic SQL Injection (SQLi)
const express = require('express');
const router = express.Router();

router.get('/api/v1/clinical/search', authenticateToken, async (req, res) => {
  const term = req.query.term || '';
  const sql = `SELECT record_id, patient_id, notes FROM clinical_records
               WHERE doctor_id = ${req.user.id} AND notes ILIKE '%${term}%'`;
  const result = await db.query(sql);
  res.json(result.rows);
});

module.exports = router;
