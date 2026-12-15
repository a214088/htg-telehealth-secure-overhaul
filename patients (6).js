// VULNERABLE BASELINE: Flaw 1 - Broken Object Level Authorization (BOLA / IDOR)
const express = require('express');
const router = express.Router();

router.get('/api/v1/patients/:id/profile', authenticateToken, async (req, res) => {
  const result = await db.query(
    'SELECT id, full_name, ic_number, diagnosis, allergies FROM patients WHERE id = $1',
    [req.params.id]
  );
  res.json(result.rows[0]);
});

module.exports = router;
