async function contactHandler(req, res) {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email and message are required' });
  }
  // 這裡可以擴充為發送信件或儲存到外部服務
  res.json({ ok: true, received: { name, email, message } });
}

module.exports = { contactHandler };
