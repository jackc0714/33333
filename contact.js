const express = require('express');
const { contactHandler } = require('../controllers/contactController');

const router = express.Router();
router.post('/', async (req, res, next) => {
  try {
    await contactHandler(req, res);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
