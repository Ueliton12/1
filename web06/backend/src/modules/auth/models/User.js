const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, unique: true },
  password: { type: String, required: true },
  phone: { type: String },
  role: { type: String, default: 'user' },
  hideZeroBalances: { type: Boolean, default: false },
  fiatCurrency: { type: String, default: 'USD' },
  avatar: { type: String, default: '/avatar-placeholder.jpg' }, // Novo
  rank: { type: Number, default: 1 }, // Novo
  level: { type: String, default: 'Junior' }, // Novo
  createdAt: { type: Date, default: Date.now }, // Novo
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', userSchema);