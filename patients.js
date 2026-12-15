// SECURE REFACTORED: Flaw 1 Fixed - Complete Mediation & Object-Level Ownership Check
const express = require('express');
const router = express.Router();

router.get('/api/v1/patients/:id/profile', authenticateToken, async (req, res) => {
  const targetId = parseInt(req.params.id, 10);
  if (isNaN(targetId)) {
    return res.status(400).json({ error: 'Invalid patient ID' });
  }
  if (req.user.role === 'patient' && req.user.id !== targetId) {
    return res.status(403).json({ error: 'Access denied: You can only view your own profile.' });
  }
  const result = await db.query(
    'SELECT id, full_name, ic_number, diagnosis, allergies FROM patients WHERE id = $1',
    [targetId]
  );
  res.json(result.rows[0]);
});

module.exports = router;
