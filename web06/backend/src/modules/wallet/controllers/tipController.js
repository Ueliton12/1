const Balance = require('../../balance/models/Balance');
const User = require('../../auth/models/User');
const Transaction = require('../models/Transaction');

exports.sendTip = async (req, res) => {
  const { toUsername, amount, crypto, isPublic } = req.body; // isPublic placeholder
  const balanceKey = crypto.toLowerCase();
  if (!toUsername || !amount || amount <= 0) return res.status(400).json({ error: 'Dados inválidos' });

  try {
    const recipient = await User.findOne({ username: toUsername });
    if (!recipient) return res.status(404).json({ error: 'Usuário não existe' });

    const senderBalance = await Balance.findOne({ userId: req.userId });
    if (!senderBalance || senderBalance.balances[balanceKey] < amount) return res.status(400).json({ error: 'Saldo insuficiente' });

    const recipientBalance = await Balance.findOne({ userId: recipient._id }) || new Balance({ userId: recipient._id });

    senderBalance.balances[balanceKey] -= amount;
    recipientBalance.balances[balanceKey] = (recipientBalance.balances[balanceKey] || 0) + amount;

    await senderBalance.save();
    await recipientBalance.save();

    const txSender = new Transaction({
      userId: req.userId,
      amount: -amount,
      crypto: balanceKey,
      type: 'tip_out',
      status: 'completed'
    });
    await txSender.save();
    const txRecipient = new Transaction({
      userId: recipient._id,
      amount: amount,
      crypto: balanceKey,
      type: 'tip_in',
      status: 'completed'
    });
    await txRecipient.save();

    res.json({ message: 'Gorjeta enviada' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao enviar gorjeta' });
  }
  
  if (isPublic) {
    const Message = require('../../chat/models/Message');
    const publicMsg = new Message({
      userId: req.userId,
      text: `@${req.user.username} enviou uma tip de $${amount} para @${toUsername}`
    });
    await publicMsg.save();
  }
};