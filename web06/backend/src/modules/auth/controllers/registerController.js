// src/modules/auth/controllers/registerController.js
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const Balance = require('../../balance/models/Balance');

exports.register = async (req, res) => {
  const { username, email, password, phone } = req.body;

  try {
    // Verifica se o usuário já existe
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ error: 'Usuário já existe' });
    }

    // Cria o novo usuário
    const user = new User({ username, email, password, phone });
    await user.save();

    // Cria o balance associado
    const newBalance = new Balance({ userId: user._id });
    await newBalance.save();

    // Gera o token JWT
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

    // Retorna a resposta
    res.status(201).json({ token });
  } catch (err) {
    console.error('Erro no registro:', err); // Log para depuração
    res.status(500).json({ error: 'Erro ao registrar usuário', details: err.message });
  }
};