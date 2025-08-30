const express = require('express');
const { verifyToken } = require('../../../middlewares/verifyToken');  // Ajuste o caminho relativo se necessário
const { getUser, updatePreferences, getPreferences } = require('../controllers/userController');  // Adicione getPreferences

const router = express.Router();
router.get('/user', verifyToken, getUser);
router.put('/preferences', verifyToken, updatePreferences);
router.get('/preferences', verifyToken, getPreferences);  // Nova rota GET para preferences

module.exports = router;