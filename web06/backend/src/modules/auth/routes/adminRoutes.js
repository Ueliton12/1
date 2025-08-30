const express = require('express');
const router = express.Router();
const { adminLogin } = require('../controllers/adminController'); // Ajuste o caminho conforme sua estrutura
const { cleanupData } = require('../controllers/cleanupController'); // Importe DESCONSTRUINDO com { }
const { verifyToken } = require('../../../middlewares/verifyToken');
const adminController = require('../controllers/adminController');

// Middleware para verificar se é admin (defina inline aqui para evitar erros)
const isAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') { // Ajuste 'role' conforme seu modelo User
    return res.status(403).json({ message: 'Acesso negado: apenas admins.' });
  }
  next();
};
router.post('/login', adminLogin);  // Aqui! Adicione isso
// Rota para limpar dados (POST para segurança)
router.post('/cleanup', verifyToken, isAdmin, async (req, res) => {
  try {
    await cleanupData();
    res.status(200).json({ message: 'Dados limpos com sucesso!' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao limpar dados.', error: error.message });
  }
});

router.get('/stats', verifyToken, isAdmin, adminController.getStats);

// Exemplo: router.get('/alguma-rota', verifyToken, isAdmin, (req, res) => { ... });

module.exports = router;