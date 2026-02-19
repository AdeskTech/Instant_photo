const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { auth, optionalAuth } = require('../middleware/auth');

// Get photographer profile (public)
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const photographer = await User.findById(req.params.id)
      .select('-password -email')
      .where('userType').equals('photographer');
    
    if (!photographer) {
      return res.status(404).json({ error: 'Photographer not found' });
    }

    res.json(photographer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update photographer profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { businessName, businessDescription, portfolioUrl, socialMedia, bio, profilePhoto } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        businessName,
        businessDescription,
        portfolioUrl,
        socialMedia,
        bio,
        profilePhoto
      },
      { new: true }
    ).select('-password');

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// List all photographers (public)
router.get('/', optionalAuth, async (req, res) => {
  try {
    const photographers = await User.find({ userType: 'photographer', isActive: true })
      .select('-password -email')
      .limit(20);

    res.json(photographers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
