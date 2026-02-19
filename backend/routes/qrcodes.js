const express = require('express');
const router = express.Router();
const qrCodeController = require('../controllers/qrCodeController');
const { auth, optionalAuth } = require('../middleware/auth');

// QR Code routes
router.post('/', auth, qrCodeController.createQRCode);
router.get('/list', auth, qrCodeController.listQRCodes);
router.get('/:code', optionalAuth, qrCodeController.getQRCode); // Public access
router.get('/:code/analytics', auth, qrCodeController.getQRAnalytics);
router.delete('/:code/deactivate', auth, qrCodeController.deactivateQRCode);

module.exports = router;
