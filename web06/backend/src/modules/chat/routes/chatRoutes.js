const express = require('express');
const { verifyToken } = require('../../../middlewares/verifyToken');
const { getMessages, sendMessage } = require('../controllers/chatController');

const router = express.Router();
router.get('/messages', verifyToken, getMessages);
router.post('/send', verifyToken, sendMessage);

module.exports = router;