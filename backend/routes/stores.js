const express = require('express');
const router = express.Router();
const upload = require('../middleware/Upload');
const Store = require('../models/Store');
const { ensureAuthenticated, ensureRole } = require('../middleware/auth');
const Joi = require('joi');

// create store (admin or store-owner)
const storeSchema = Joi.object({
  name: Joi.string().min(2).max(120).required(),
  email: Joi.string().email().allow('', null),
  address: Joi.string().max(400).allow('', null),
  owner: Joi.string().optional()
});

// Admin or store-owner can add
router.post('/', ensureAuthenticated, upload.array('photos', 5), async (req, res) => {
  try {
    const { error, value } = storeSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const photos = (req.files || []).map(f => `/uploads/${f.filename}`);
    const store = new Store({ ...value, photos, owner: value.owner || (req.user.role === 'store-owner' ? req.user._id : undefined) });

    await store.save();
    res.json({ store });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// get all stores with optional search name/address & sort
router.get('/', async (req, res) => {
  try {
    const { q, address, sortBy='name', order='asc', page=1, limit=20 } = req.query;
    const filter = {};
    if (q) filter.name = { $regex: q, $options: 'i' };
    if (address) filter.address = { $regex: address, $options: 'i' };

    const sort = {};
    sort[sortBy] = order === 'asc' ? 1 : -1;

    const stores = await Store.find(filter).sort(sort).skip((page-1)*limit).limit(Number(limit));
    // compute average rating for each store (aggregate)
    const mapped = await Promise.all(stores.map(async s => {
      const ratings = await require('../models/Rating').find({ store: s._id });
      const avg = ratings.length ? (ratings.reduce((a,b)=>a+b.rating,0)/ratings.length) : 0;
      return { ...s.toObject(), averageRating: avg.toFixed(2), userSubmittedRating: null };
    }));

    res.json({ stores: mapped });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// get store details
router.get('/:id', async (req, res) => {
  try {
    const store = await Store.findById(req.params.id).populate('owner', 'name email address role');
    if (!store) return res.status(404).json({ message: 'Store not found' });
    const ratings = await require('../models/Rating').find({ store: store._id }).populate('user', 'name email');
    const avg = ratings.length ? (ratings.reduce((a,b)=>a+b.rating,0)/ratings.length) : 0;
    res.json({ store, ratings, averageRating: avg.toFixed(2) });
  } catch(err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
