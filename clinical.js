// SECURE REFACTORED: Flaw 2 Fixed - Parameterized Prepared Statements + Allowlist Validation
const express = require('express');
const router = express.Router();

router.get('/api/v1/clinical/search', authenticateToken, async (req, res) => {
  const term = (req.query.term || '').trim();
  if (!term || term.length > 100 || !/^[a-zA-Z0-9\s-]+$/.test(term)) {
    return res.status(400).json({ error: 'Invalid search query.' });
  }
  const sql = 'SELECT record_id, patient_id, notes FROM clinical_records WHERE doctor_id = $1 AND notes ILIKE $2';
  const result = await db.query(sql, [req.user.id, `%${term}%`]);
  res.json(result.rows);
});

module.exports = router;
