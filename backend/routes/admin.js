const express = require('express');
const router = express.Router();
const { ensureAuthenticated, ensureRole } = require('../middleware/auth');
const User = require('../models/User');
const Store = require('../models/Store');
const Rating = require('../models/Rating');

// admin-only middleware
router.use(ensureRole('admin'));

// dashboard counts
router.get('/dashboard', async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalStores = await Store.countDocuments();
  const totalRatings = await Rating.countDocuments();
  res.json({ totalUsers, totalStores, totalRatings });
});

// list users (with filters)
router.get('/users', async (req, res) => {
  const { q, role, sortBy='name', order='asc' } = req.query;
  const filter = {};
  if (q) filter.$or = [{ name: { $regex: q, $options: 'i' } }, { email: { $regex: q, $options: 'i' } }, { address: { $regex: q, $options: 'i' } }];
  if (role) filter.role = role;
  const sort = {};
  sort[sortBy] = order === 'asc' ? 1 : -1;
  const users = await User.find(filter).sort(sort).select('-password');
  res.json({ users });
});

// create user (admin)
router.post('/users', async (req, res) => {
  // similar validation & create as in auth route, with role allowed
  // (left as an exercise to keep this concise)
  res.status(501).json({ message: 'Create user by admin not implemented in this snippet' });
});

module.exports = router;
