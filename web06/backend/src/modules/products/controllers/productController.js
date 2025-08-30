const Product = require('../models/Product');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Config multer para upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '../../../../public/uploads');
    if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage }).single('image');

// Criar produto
exports.createProduct = (req, res) => {
  upload(req, res, async (err) => {
    if (err) return res.status(500).json({ error: 'Erro no upload' });
    const { name, value } = req.body;
    let imageUrl = req.body.imageUrl; // Se for URL
    if (req.file) imageUrl = `/uploads/${req.file.filename}`; // Se for upload
    if (!imageUrl) return res.status(400).json({ error: 'Imagem requerida' });

    try {
      const product = new Product({ imageUrl, name, value });
      await product.save();
      res.status(201).json(product);
    } catch (err) {
      res.status(500).json({ error: 'Erro ao criar produto' });
    }
  });
};

// Listar produtos
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar produtos' });
  }
};

// Deletar produto
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ error: 'Produto não encontrado' });
    // Opcional: deletar imagem do FS se for upload
    if (product.imageUrl.startsWith('/uploads/')) {
      fs.unlinkSync(path.join(__dirname, '../../../../public' + product.imageUrl));
    }
    res.json({ message: 'Produto deletado' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao deletar produto' });
  }
};