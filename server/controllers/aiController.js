const getSmartReplies = async (req, res, next) => {
  try {
    const { text } = req.body;
    
    if (!text) return res.json({ success: true, data: [] });

    const suggestions = [];
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('hello') || lowerText.includes('hi')) {
      suggestions.push('Hey there!', 'Hello! How are you?', 'Hi!');
    } else if (lowerText.includes('how are you')) {
      suggestions.push("I'm doing great!", 'Good, and you?', 'Fantastic!');
    } else if (lowerText.includes('meeting')) {
      suggestions.push('Sure, what time?', 'I am available.', 'Send me the invite.');
    } else if (lowerText.includes('thanks') || lowerText.includes('thank')) {
      suggestions.push('You are welcome!', 'No problem.', 'Anytime!');
    } else {
      suggestions.push('Sounds good!', 'Got it.', 'Thanks for letting me know.');
    }

    res.json({ success: true, data: suggestions });
  } catch (error) {
    // Return empty instead of error for smooth experience
    res.json({ success: true, data: [] });
  }
};

module.exports = { getSmartReplies };
