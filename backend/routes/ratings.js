const express = require('express');
const router = express.Router();
const Rating = require('../models/Rating');
const Store = require('../models/Store');
const { ensureAuthenticated } = require('../middleware/auth');
const Joi = require('joi');

const ratingSchema = Joi.object({
  storeId: Joi.string().required(),
  rating: Joi.number().min(1).max(5).required()
});

// submit or update rating
router.post('/', ensureAuthenticated, async (req, res) => {
  try {
    const { error, value } = ratingSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const { storeId, rating } = value;
    const store = await Store.findById(storeId);
    if (!store) return res.status(404).json({ message: 'Store not found' });

    const existing = await Rating.findOne({ user: req.user._id, store: storeId });
    if (existing) {
      existing.rating = rating;
      await existing.save();
      return res.json({ rating: existing });
    }
    const newRating = new Rating({ user: req.user._id, store: storeId, rating });
    await newRating.save();
    res.json({ rating: newRating });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'You already rated this store' });
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
