const User = require('../models/User');
const Message = require('../models/Message');

const getStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalMessages = await Message.countDocuments();
    const onlineUsers = await User.countDocuments({ status: 'online' });

    res.json({
      success: true,
      data: {
        totalUsers,
        totalMessages,
        onlineUsers,
        growth: 12, // Placeholder
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStats };
