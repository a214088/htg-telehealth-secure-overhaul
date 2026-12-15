// VULNERABLE BASELINE: Flaw 4 - Unrestricted File Upload & Path Traversal
const express = require('express');
const path = require('path');
const fs = require('fs');
const router = express.Router();

router.post('/api/v1/lab-reports/upload', upload.single('report'), (req, res) => {
  const destPath = path.join(__dirname, '../public/uploads', req.file.originalname);
  fs.writeFileSync(destPath, req.file.buffer);
  res.json({ url: `/uploads/${req.file.originalname}` });
});

module.exports = router;
