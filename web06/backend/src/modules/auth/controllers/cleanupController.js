const User = require('../models/User');
const Balance = require('../../balance/models/Balance'); // Ajuste se necessário
const Transaction = require('../../wallet/models/Transaction'); // Ajuste se necessário

// Função de limpeza: apaga todos os usuários (exceto talvez o admin principal, se quiser preservar), balances, transactions e tokens relacionados.
async function cleanupData() {
  try {
    // Apagar todos os usuários (preservando role 'superadmin' se existir)
    await User.deleteMany({ role: { $ne: 'superadmin' } }); // Mude para deleteMany({}) se quiser apagar todos

    // Apagar balances
    await Balance.deleteMany({});

    // Apagar transactions (incluindo tips, wallets, etc.)
    await Transaction.deleteMany({});

    // Se houver um modelo de Token separado (ex: RefreshToken), adicione aqui:
    // await RefreshToken.deleteMany({});

    console.log('Dados limpos com sucesso: usuários, tokens, balances e transactions apagados.');
  } catch (error) {
    console.error('Erro ao limpar dados:', error);
  }
}

module.exports = { cleanupData };