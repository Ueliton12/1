const express = require('express');
const { verifyToken } = require('../../../middlewares/verifyToken');
const { getWallet, createDeposit, createWithdraw, webhook, exchange } = require('../controllers/walletController');
const { sendTip } = require('../controllers/tipController');

const router = express.Router();

router.get('/', verifyToken, getWallet); // Apenas getWallet como callback
router.post('/deposit', verifyToken, createDeposit);
router.post('/withdraw', verifyToken, createWithdraw);
router.post('/exchange', verifyToken, exchange);
router.post('/webhook', webhook);
router.post('/tip', verifyToken, sendTip);

// Rota separada para transações
router.get('/transactions', verifyToken, async (req, res) => {
  const Transaction = require('../models/Transaction');
  try {
    const transactions = await Transaction.find({ userId: req.userId });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao obter transações' });
  }
});

module.exports = router;