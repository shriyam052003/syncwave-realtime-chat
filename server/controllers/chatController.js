const Message = require('../models/Message');
const Group = require('../models/Group');

const sendMessage = async (req, res, next) => {
  try {
    const { receiver, content, type, group } = req.body;
    const sender = req.user.id;

    const message = await Message.create({
      sender,
      receiver,
      group,
      content,
      type,
    });

    const populatedMessage = await message.populate('sender', 'username avatar');

    res.status(201).json({ success: true, data: populatedMessage });
  } catch (error) {
    next(error);
  }
};

const getMessages = async (req, res, next) => {
  try {
    const { userId, groupId } = req.query;
    const currentUserId = req.user.id;

    let query = {};
    if (groupId) {
      query = { group: groupId };
    } else {
      query = {
        $or: [
          { sender: currentUserId, receiver: userId },
          { sender: userId, receiver: currentUserId },
        ],
      };
    }

    const messages = await Message.find(query)
      .sort({ createdAt: 1 })
      .populate('sender', 'username avatar')
      .limit(50);

    res.json({ success: true, data: messages });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  sendMessage,
  getMessages,
};
