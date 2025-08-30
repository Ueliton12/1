const express = require('express');
const { verifyToken } = require('../../../middlewares/verifyToken');  // Desestrutura para pegar a função
const router = express.Router();
router.get('/me', verifyToken, (req, res) => {
  res.json({ userId: req.userId });
});

module.exports = router;