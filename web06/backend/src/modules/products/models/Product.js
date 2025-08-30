const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  imageUrl: { type: String, required: true }, // URL da imagem (salva após upload ou URL direta)
  name: { type: String, required: true },
  value: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);