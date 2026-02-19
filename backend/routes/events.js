const express = require('express');
const router = express.Router();
const { auth, isPhotographer } = require('../middleware/auth');
const Event = require('../models/Event');

// Create event
router.post('/', auth, isPhotographer, async (req, res) => {
  try {
    const { name, description, eventDate, eventLocation, eventType } = req.body;
    
    if (!name) {
      return res.status(400).json({ error: 'Event name required' });
    }

    const event = new Event({
      name,
      description,
      eventDate: new Date(eventDate),
      eventLocation,
      eventType: eventType || 'other',
      photographerId: req.user.id
    });

    await event.save();
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get events for photographer
router.get('/', auth, isPhotographer, async (req, res) => {
  try {
    const events = await Event.find({ photographerId: req.user.id })
      .sort({ eventDate: -1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single event
router.get('/:id', auth, isPhotographer, async (req, res) => {
  try {
    const event = await Event.findOne({ 
      _id: req.params.id, 
      photographerId: req.user.id 
    });
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    res.json(event);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update event
router.put('/:id', auth, isPhotographer, async (req, res) => {
  try {
    const event = await Event.findOneAndUpdate(
      { _id: req.params.id, photographerId: req.user.id },
      req.body,
      { new: true }
    );
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    res.json(event);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete event
router.delete('/:id', auth, isPhotographer, async (req, res) => {
  try {
    const event = await Event.findOneAndDelete({
      _id: req.params.id,
      photographerId: req.user.id
    });
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    res.json({ message: 'Event deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
