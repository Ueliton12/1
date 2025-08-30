const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Transaction = require('../../wallet/models/Transaction'); // Ajuste path se necessário
const { checkAdmin } = require('../../../middlewares/verifyToken'); // Ajuste path

exports.adminLogin = (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin123' && password === 'admin123') {
    const token = jwt.sign({ id: 'admin', role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  } else {
    res.status(401).json({ message: 'Credenciais inválidas' });
  }
};

exports.getStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const totalUsers = await User.countDocuments({ role: 'user' });
    const newUsersToday = await User.countDocuments({ createdAt: { $gte: today, $lt: tomorrow }, role: 'user' });
    const totalManagers = await User.countDocuments({ role: 'manager' });
    const totalModerators = await User.countDocuments({ role: 'moderator' });

    const totalDepositsAgg = await Transaction.aggregate([
      { $match: { type: 'deposit', status: 'success' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    const totalDeposits = totalDepositsAgg[0]?.total || 0;

    const totalDepositsTodayAgg = await Transaction.aggregate([
      { $match: { type: 'deposit', status: 'success', createdAt: { $gte: today, $lt: tomorrow } } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    const totalDepositsToday = totalDepositsTodayAgg[0]?.total || 0;

    const totalWithdrawalsAgg = await Transaction.aggregate([
      { $match: { type: 'withdrawal', status: 'success' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    const totalWithdrawals = totalWithdrawalsAgg[0]?.total || 0;

    const totalWithdrawalsTodayAgg = await Transaction.aggregate([
      { $match: { type: 'withdrawal', status: 'success', createdAt: { $gte: today, $lt: tomorrow } } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    const totalWithdrawalsToday = totalWithdrawalsTodayAgg[0]?.total || 0;

    const totalProfit = totalDeposits - totalWithdrawals;
    const totalProfitToday = totalDepositsToday - totalWithdrawalsToday;

    res.json({
      totalUsers,
      newUsersToday,
      totalManagers,
      totalModerators,
      totalDeposits,
      totalDepositsToday,
      totalWithdrawals,
      totalWithdrawalsToday,
      totalProfit,
      totalProfitToday
    });
  } catch (err) {
    res.status(500).json({ message: 'Erro ao buscar stats' });
  }
};