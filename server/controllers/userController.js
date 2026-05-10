const User = require('../models/User');
const { getIsConnected } = require('../config/db');
const demoStore = require('../services/demoStore');

const searchUsers = async (req, res, next) => {
  try {
    const { query } = req.query;
    
    if (!getIsConnected()) {
      // Return demo user if searching
      return res.json({ success: true, data: [{ _id: 'demo-1', username: 'Alex Demo', status: 'online' }] });
    }

    const users = await User.find({
      $or: [
        { username: { $regex: query, $options: 'i' } },
        { email: { $regex: query, $options: 'i' } },
      ],
      _id: { $ne: req.user.id },
    }).select('username email avatar status');

    res.json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
};

const getMe = async (req, res, next) => {
  try {
    if (!getIsConnected()) {
      const user = demoStore.users.findById(req.user.id);
      return res.json({ success: true, data: user });
    }
    const user = await User.findById(req.user.id).select('-password');
    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

module.exports = { searchUsers, getMe };
