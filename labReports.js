// SECURE REFACTORED: Flaw 4 Fixed - PDF Magic Bytes + UUID Rename + Non-Public Vault
const express = require('express');
const crypto = require('crypto');
const path = require('path');
const fs = require('fs');
const router = express.Router();

const VAULT_DIR = path.resolve(process.env.LAB_VAULT_DIR || '/var/htg_private_vault/lab_reports');

router.post('/api/v1/lab-reports/upload', authenticateToken, upload.single('report'), (req, res) => {
  if (!req.file || !req.file.buffer.slice(0, 5).equals(Buffer.from('%PDF-'))) {
    return res.status(415).json({ error: 'Invalid file: Only genuine PDF files are allowed.' });
  }
  const safeName = `${crypto.randomUUID()}.pdf`;
  const targetPath = path.join(VAULT_DIR, safeName);
  fs.writeFileSync(targetPath, req.file.buffer);
  res.status(201).json({ status: 'uploaded', reportId: safeName });
});

module.exports = router;
