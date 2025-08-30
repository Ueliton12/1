// src/modules/balance/controllers/balanceController.js
const Balance = require('../models/Balance');
const User = require('../../auth/models/User');

exports.getBalance = async (req, res) => {
  try {
    const balance = await Balance.findOne({ userId: req.userId });
    const user = await User.findById(req.userId).select('hideZeroBalances fiatCurrency');

    if (!balance) {
      return res.status(404).json({ error: 'Saldo não encontrado' });
    }

    const defaultBalances = { btc: 0, bch: 0, usdt: 0, bnb: 0, ltc: 0, eth: 0 };
    let balances = { ...defaultBalances, ...(balance.balances || {}) };

    if (user.hideZeroBalances) {
      balances = Object.fromEntries(Object.entries(balances).filter(([_, value]) => value > 0));
    }

    res.json({
      balances,
      hideZeroBalances: user.hideZeroBalances || false,
      fiatCurrency: user.fiatCurrency || 'USD',
    });
  } catch (err) {
    console.error('Erro ao obter saldo:', err);
    res.status(500).json({ error: 'Erro ao obter saldo' });
  }
};