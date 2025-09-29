const express = require('express');
const router = express.Router();
const passport = require('passport');
const bcrypt = require('bcrypt');
const Joi = require('joi');
const User = require('../models/User');

// validation for signup
const signupSchema = Joi.object({
  name: Joi.string().min(20).max(60).required(),
  email: Joi.string().email().required(),
  address: Joi.string().max(400).allow('', null),
  password: Joi.string().pattern(/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/).required()
});

// signup
router.post('/signup', async (req, res) => {
  try {
    const { error, value } = signupSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const { name, email, address, password } = value;
    let user = await User.findOne({ email: email.toLowerCase() });
    if (user) return res.status(400).json({ message: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    user = new User({ name, email: email.toLowerCase(), address, password: hashed });
    await user.save();
    // auto-login
    req.login(user, (err) => {
      if (err) return res.status(500).json({ message: 'Error logging in' });
      const safe = { _id: user._id, name: user.name, email: user.email, role: user.role };
      res.json({ user: safe });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// login
router.post('/login', (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.status(400).json({ message: info?.message || 'Login failed' });
    req.login(user, (err) => {
      if (err) return next(err);
      const safe = { _id: user._id, name: user.name, email: user.email, role: user.role };
      res.json({ user: safe });
    });
  })(req, res, next);
});

// logout
router.post('/logout', (req, res) => {
  req.logout(() => {});
  req.session.destroy(() => res.json({ message: 'Logged out' }));
});

// get current user
router.get('/me', (req, res) => {
  if (!req.user) return res.json({ user: null });
  const safe = { _id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role };
  res.json({ user: safe });
});

module.exports = router;
