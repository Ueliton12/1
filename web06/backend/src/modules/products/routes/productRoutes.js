const express = require('express');
const router = express.Router();
const { verifyToken, checkAdmin } = require('../../../middlewares/verifyToken');
const productController = require('../controllers/productController');

// Wrapper para checkAdmin com logging para debug
const checkAdminWithLog = (req, res, next) => {
  console.log('Verificando role de admin:', req.user?.role); // Debug: veja no console do server
  checkAdmin(req, res, next);
};

router.post('/', verifyToken, checkAdminWithLog, productController.createProduct);
router.get('/', productController.getProducts); // Público para usuários verem
router.delete('/:id', verifyToken, checkAdminWithLog, productController.deleteProduct);

module.exports = router;