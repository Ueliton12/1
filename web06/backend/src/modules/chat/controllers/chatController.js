const Message = require('../models/Message');
const User = require('../../auth/models/User');
const Notification = require('../../notification/models/Notification'); // Se notification não existir, crie abaixo

exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 }).limit(50).populate('userId', 'username avatar rank level');
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao obter mensagens' });
  }
};

exports.sendMessage = async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Texto obrigatório' });

  try {
    const message = new Message({ userId: req.userId, text });
    await message.save();

    // Parse mentions e cria notificações
    const mentions = text.match(/@(\w+)/g);
    if (mentions) {
      for (const mention of mentions) {
        const username = mention.slice(1);
        const mentionedUser = await User.findOne({ username });
        if (mentionedUser) {
          const notif = new Notification({
            userId: mentionedUser._id,
            text: `@${req.user.username} mencionou você: ${text}`
          });
          await notif.save();
        }
      }
    }

    res.json({ message: 'Mensagem enviada' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao enviar mensagem' });
  }
};