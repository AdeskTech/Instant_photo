const express = require('express');
const router = express.Router();

// Placeholder routes for downloads
router.get('/:qrCode', (req, res) => {
  res.json({ message: 'Get downloads route - TODO' });
});

router.post('/:photoId', (req, res) => {
  res.json({ message: 'Download photo route - TODO' });
});

module.exports = router;
