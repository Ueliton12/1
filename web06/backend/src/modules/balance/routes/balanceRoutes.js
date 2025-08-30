const express = require('express');
const { verifyToken } = require('../../../middlewares/verifyToken');  // Ajuste o caminho relativo se necessário
const { getBalance } = require('../controllers/balanceController');

const router = express.Router();
router.get('/', verifyToken, getBalance);

module.exports = router;