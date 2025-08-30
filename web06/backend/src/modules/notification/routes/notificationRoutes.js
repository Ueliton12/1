const express = require('express');
const { verifyToken } = require('../../../middlewares/verifyToken');
const { getNotifications, markRead } = require('../controllers/notificationController');

const router = express.Router();
router.get('/', verifyToken, getNotifications);
router.post('/mark-read', verifyToken, markRead);

module.exports = router;