function healthHandler(req, res) {
  res.json({ status: 'ok', timestamp: Date.now() });
}

module.exports = { healthHandler };
