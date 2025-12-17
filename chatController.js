const { getAIResponse } = require('../utils/ai');

async function chatHandler(req, res) {
  const { message } = req.body || {};
  if (!message) return res.status(400).json({ error: 'message is required' });

  const response = await getAIResponse(message, { source: 'chat' });
  res.json({ reply: response });
}

module.exports = { chatHandler };
