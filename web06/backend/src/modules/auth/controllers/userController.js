// src/modules/auth/controllers/userController.js
const User = require('../models/User');

exports.getUser = (req, res) => {
  res.json({ message: 'User details placeholder' });
};

exports.getPreferences = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
    res.json({
      hideZeroBalances: user.hideZeroBalances || false, // Valor padrão se não definido
      fiatCurrency: user.fiatCurrency || 'USD', // Valor padrão se não definido
    });
  } catch (err) {
    console.error('Erro ao buscar preferências:', err);
    res.status(500).json({ error: 'Erro ao buscar preferências' });
  }
};

exports.updatePreferences = async (req, res) => {
  const { hideZeroBalances, fiatCurrency } = req.body;
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });

    if (hideZeroBalances !== undefined) user.hideZeroBalances = hideZeroBalances;
    if (fiatCurrency) user.fiatCurrency = fiatCurrency.toUpperCase(); // Padroniza para maiúsculo

    await user.save();
    res.json({
      message: 'Preferências atualizadas',
      preferences: { hideZeroBalances: user.hideZeroBalances, fiatCurrency: user.fiatCurrency },
    });
  } catch (err) {
    console.error('Erro ao atualizar preferências:', err);
    res.status(500).json({ error: 'Erro ao atualizar preferências' });
  }
};

// Adicionado para checar admin role em requests
exports.isAdmin = async (req, res, next) => {
  const user = await User.findById(req.userId);
  if (user && user.role === 'admin' || user.role === 'superadmin') {
    next();
  } else {
    res.status(403).json({ error: 'Acesso negado: Admin apenas' });
  }
};