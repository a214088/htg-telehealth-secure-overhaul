// VULNERABLE BASELINE: Flaw 3 - Stored Cross-Site Scripting (Stored XSS)
const express = require('express');
const router = express.Router();

router.post('/api/v1/prescriptions/notes', authenticateToken, async (req, res) => {
  await db.query(
    'UPDATE prescriptions SET notes = $1 WHERE id = $2',
    [req.body.note, req.body.prescriptionId]
  );
  res.json({ status: 'saved' });
});

module.exports = router;
