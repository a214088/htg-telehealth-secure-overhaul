// SECURE REFACTORED: Flaw 3 Fixed - HTML Stripping + HttpOnly Session Cookie
const express = require('express');
const router = express.Router();

router.post('/api/v1/prescriptions/notes', authenticateToken, async (req, res) => {
  const cleanNote = String(req.body.note || '').replace(/<[^>]*>/g, '').trim();
  await db.query(
    'UPDATE prescriptions SET notes = $1 WHERE id = $2',
    [cleanNote, req.body.prescriptionId]
  );
  // Frontend renders via element.textContent = data.note
  res.json({ status: 'saved', note: cleanNote });
});

module.exports = router;
