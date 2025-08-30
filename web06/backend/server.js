require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');
const http = require('http');
const socketIo = require('socket.io'); // Instale se usar: npm i socket.io
const axios = require('axios');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: '*' } }); // Opcional para real-time

app.use(cors());
app.use(express.json());

// Servir arquivos estáticos para uploads
app.use('/uploads', express.static('public/uploads'));

connectDB();

const { cleanupData } = require('./src/modules/auth/controllers/cleanupController');
const loginRoutes = require('./src/modules/auth/routes/loginRoutes');
const registerRoutes = require('./src/modules/auth/routes/registerRoutes');
const meRoutes = require('./src/modules/auth/routes/meRoutes');
const userRoutes = require('./src/modules/auth/routes/userRoutes');
const adminRoutes = require('./src/modules/auth/routes/adminRoutes');
const balanceRoutes = require('./src/modules/balance/routes/balanceRoutes');
const walletRoutes = require('./src/modules/wallet/routes/walletRoutes');
const productRoutes = require('./src/modules/products/routes/productRoutes');
const chatRoutes = require('./src/modules/chat/routes/chatRoutes');
const notificationRoutes = require('./src/modules/notification/routes/notificationRoutes');

app.use('/api/auth', loginRoutes);
app.use('/api/auth', registerRoutes);
app.use('/api/auth', meRoutes);
app.use('/api/auth', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/balance', balanceRoutes);
app.use('/api/wallet', walletRoutes);
app.use('/api/products', productRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/notifications', notificationRoutes);

app.get('/coingecko/simple/price', async (req, res) => {
  const { ids, vs_currencies } = req.query;
  try {
    const response = await axios.get(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=${vs_currencies}`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar taxas' });
  }
});
// Socket.io para chat real-time (opcional: comente se não quiser, use polling no frontend)
io.on('connection', (socket) => {
  console.log('Usuário conectado ao socket');
  socket.on('sendMessage', async (data) => {
    const chatController = require('./src/modules/chat/controllers/chatController');
    // Chame a lógica de sendMessage e emita
    const req = { body: { text: data.text }, userId: data.userId }; // Simule req
    const res = { json: (msg) => io.emit('newMessage', msg) };
    await chatController.sendMessage(req, res);
  });
  socket.on('disconnect', () => console.log('Usuário desconectado'));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));