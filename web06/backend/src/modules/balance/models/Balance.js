const mongoose = require('mongoose');

const balanceSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true, // Garante que cada usuário tenha apenas um balance
  },
  balances: {
    btc: { type: Number, default: 0 },
    bch: { type: Number, default: 0 },
    usdt: { type: Number, default: 0 },
    bnb: { type: Number, default: 0 },
    ltc: { type: Number, default: 0 },
    eth: { type: Number, default: 0 },
    // Para adicionar mais cryptos dinamicamente, considere usar um array ou Map no futuro
  },
  updatedAt: { type: Date, default: Date.now }, // Para rastrear atualizações
});

// Método para somar todos os saldos
balanceSchema.methods.getTotalBalance = function () {
  return Object.values(this.balances).reduce((sum, value) => sum + value, 0);
};

// Índice único para userId
balanceSchema.index({ userId: 1 }, { unique: true });

module.exports = mongoose.model('Balance', balanceSchema);