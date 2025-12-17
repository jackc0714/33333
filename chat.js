const express = require('express');
const { chatHandler } = require('../controllers/chatController');

const router = express.Router();
router.post('/', async (req, res, next) => {
  try {
    await chatHandler(req, res);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
