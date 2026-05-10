const User = require('../models/User');
const { generateToken } = require('../services/authService');
const { getIsConnected } = require('../config/db');
const demoStore = require('../services/demoStore');

const register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    if (!getIsConnected()) {
      const userExists = demoStore.users.find({ $or: [{ email }, { username }] });
      if (userExists) return res.status(400).json({ success: false, message: 'User already exists' });
      
      const user = demoStore.users.create({ username, email, password });
      return res.status(201).json({
        success: true,
        data: { _id: user._id, username: user.username, email: user.email, token: generateToken(user._id) },
      });
    }

    const userExists = await User.findOne({ $or: [{ email }, { username }] });
    if (userExists) return res.status(400).json({ success: false, message: 'User already exists' });

    const user = await User.create({ username, email, password });
    res.status(201).json({
      success: true,
      data: { _id: user._id, username: user.username, email: user.email, token: generateToken(user._id) },
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!getIsConnected()) {
      const user = demoStore.users.find({ email });
      if (user && user.password === password) { // Simple comparison for demo
        return res.json({
          success: true,
          data: { _id: user._id, username: user.username, email: user.email, token: generateToken(user._id) },
        });
      }
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const user = await User.findOne({ email });
    if (user && (await user.comparePassword(password))) {
      res.json({
        success: true,
        data: { _id: user._id, username: user.username, email: user.email, token: generateToken(user._id) },
      });
    } else {
      res.status(401).json({ success: false, message: 'Invalid email or password' });
    }
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login };
