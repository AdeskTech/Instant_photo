const express = require('express');
const router = express.Router();

// Placeholder routes for photos
router.post('/upload', (req, res) => {
  res.json({ message: 'Photo upload route - TODO' });
});

router.get('/', (req, res) => {
  res.json({ message: 'Get photos route - TODO' });
});

module.exports = router;
