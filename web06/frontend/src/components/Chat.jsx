// src/components/Chat.jsx
import { useContext, useEffect, useState, useRef } from 'react';
import api from '../config/axios.js';
import { AuthContext } from '../context/AuthContext.jsx';
import toast from 'react-hot-toast';

const Chat = () => {
  const { isAuthenticated, user } = useContext(AuthContext);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [notifications, setNotifications] = useState([]); // Para mentions
  const chatRef = useRef(null);

  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchMessages = async () => {
      const res = await api.get('/chat/messages');
      setMessages(res.data.map(msg => ({
        ...msg,
        highlighted: msg.text.includes(`@${user.username}`)
      })));
    };
    fetchMessages();
    const msgInterval = setInterval(fetchMessages, 5000);

    const fetchNotifications = async () => {
      const res = await api.get('/notifications');
      const newNotifs = res.data.filter(n => !n.read);
      if (newNotifs.length > 0) {
        newNotifs.forEach(n => toast(n.text));
        await api.post('/notifications/mark-read'); // Marca como lidas
      }
      setNotifications(res.data);
    };
    fetchNotifications();
    const notifInterval = setInterval(fetchNotifications, 10000);

    return () => {
      clearInterval(msgInterval);
      clearInterval(notifInterval);
    };
  }, [isAuthenticated, user]);

  const sendMessage = async () => {
    if (!newMessage) return;
    await api.post('/chat/send', { text: newMessage });
    setNewMessage('');
  };

  const mentionUser = (username) => {
    setNewMessage(prev => `${prev}@${username} `);
  };

  useEffect(() => {
    chatRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="h-[calc(100vh-16rem)] bg-gray-900 p-4 overflow-y-auto flex flex-col">
      {messages.map((msg) => (
        <div key={msg._id} className={`mb-4 flex items-start ${msg.highlighted ? 'bg-blue-900/50 rounded p-2' : ''}`}>
          <div className="relative mr-2">
            <img src={msg.userId?.avatar || '/avatar-placeholder.jpg'} alt="Avatar" className="w-10 h-10 rounded-full" />
            <span className="absolute bottom-0 left-0 bg-green-500 text-white text-xs rounded-full px-1">{msg.userId?.rank || 1} Rank</span>
          </div>
          <div>
            <p className="font-bold cursor-pointer text-gray-300" onClick={() => mentionUser(msg.userId?.username)}>
              {msg.userId?.username || 'Usuário Desconhecido'} <span className="text-sm text-gray-500">({msg.userId?.level || 'Junior'})</span>
            </p>
            <p className="text-white">{msg.text}</p>
          </div>
        </div>
      ))}
      <div ref={chatRef} />
      <input
        type="text"
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
        placeholder="Texto ou /comando"
        className="mt-auto p-2 bg-gray-700 rounded w-full text-white transform perspective-1000 hover:rotateX-12 transition-transform duration-300" // Adicionado 3D no input (como botão)
      />
    </div>
  );
};

export default Chat;