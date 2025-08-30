const axios = require('axios');
const crypto = require('crypto');
const Balance = require('../../balance/models/Balance');
const Transaction = require('../models/Transaction');

const currencyMap = {
  'BTC': 'btc',
  'BCH': 'bch',
  'USDT': 'usdttrc20',
  'BNB': 'bnbbsc',
  'LTC': 'ltc'
};

const reverseMap = {
  'btc': 'btc',
  'bch': 'bch',
  'usdttrc20': 'usdt',
  'bnbbsc': 'bnb',
  'ltc': 'ltc'
};

exports.getWallet = (req, res) => {
  res.json({ wallet: 'Carteira multi-cripto integrada (BTC, BCH, USDT TRC20, BNB BSC, LTC)' });
};

exports.createDeposit = async (req, res) => {
  const { amount, crypto } = req.body;
  const upperCrypto = crypto.toUpperCase();
  if (!amount || amount <= 0 || !currencyMap[upperCrypto]) return res.status(400).json({ error: 'Dados inválidos (crypto deve ser BTC, BCH, USDT, BNB ou LTC)' });

  const payCurrency = currencyMap[upperCrypto];

  try {
    const response = await axios.post('https://api.nowpayments.io/v1/invoice', {
      price_amount: amount,
      price_currency: payCurrency,
      pay_currency: payCurrency,
      ipn_callback_url: `${process.env.BASE_URL}/api/wallet/webhook`,
      order_id: req.userId.toString(),
      order_description: `Depósito ${upperCrypto}`
    }, {
      headers: {
        'x-api-key': process.env.NOWPAYMENTS_API_KEY,
        'Content-Type': 'application/json'
      }
    });

    const tx = new Transaction({
      userId: req.userId,
      amount,
      crypto: upperCrypto.toLowerCase(),
      type: 'deposit',
      status: 'pending'
    });
    await tx.save();

    res.json({ invoice_url: response.data.invoice_url });
  } catch (err) {
    res.status(500).json({ error: err.response?.data?.message || 'Erro no depósito' });
  }
};

exports.createWithdraw = async (req, res) => {
  const { amount, address, crypto, network } = req.body; // Adicionado network (ignore por agora, ou integre com NowPayments se suportado)
  const upperCrypto = crypto.toUpperCase();
  if (!amount || amount <= 0 || !address || !currencyMap[upperCrypto]) return res.status(400).json({ error: 'Dados inválidos' });

  const currency = currencyMap[upperCrypto];
  const balanceKey = upperCrypto.toLowerCase();

  try {
    const balance = await Balance.findOne({ userId: req.userId });
    const effectiveAmount = amount * 1.05; // Taxa 5% (debita mais)
    if (!balance || balance.balances[balanceKey] < effectiveAmount) return res.status(400).json({ error: 'Saldo insuficiente' });
    if (amount < 10) return res.status(400).json({ error: 'Mínimo 10 USD' }); // Placeholder, converta se necessário

    const response = await axios.post('https://api.nowpayments.io/v1/payout', {
      withdrawals: [{
        amount, // Envia amount - taxa implicitamente, mas debita effective
        currency,
        address,
        ipn_callback_url: `${process.env.BASE_URL}/api/wallet/webhook`
      }]
    }, {
      headers: {
        'x-api-key': process.env.NOWPAYMENTS_API_KEY,
        'Content-Type': 'application/json'
      }
    });

    balance.balances[balanceKey] -= effectiveAmount;
    await balance.save();

    const tx = new Transaction({
      userId: req.userId,
      amount: -amount,
      crypto: balanceKey,
      type: 'withdraw',
      status: 'pending'
    });
    await tx.save();

    res.json({ message: 'Saque iniciado', payout_id: response.data.payout_id });
  } catch (err) {
    res.status(500).json({ error: err.response?.data?.message || 'Erro no saque' });
  }
};

exports.exchange = async (req, res) => {
  const { from, to, amount } = req.body;
  const fromKey = from.toLowerCase();
  const toKey = to.toLowerCase();
  if (!amount || amount <= 0 || fromKey === toKey) return res.status(400).json({ error: 'Dados inválidos' });

  try {
    const balance = await Balance.findOne({ userId: req.userId });
    const effectiveAmount = amount * 1.05; // Taxa 5%
    if (!balance || balance.balances[fromKey] < effectiveAmount) return res.status(400).json({ error: 'Saldo insuficiente' });

    // Placeholder conversão 1:1; use API Coingecko para taxa real
    const receivedAmount = amount * 0.95; // Após taxa

    balance.balances[fromKey] -= effectiveAmount;
    balance.balances[toKey] = (balance.balances[toKey] || 0) + receivedAmount;
    await balance.save();

    const tx = new Transaction({
      userId: req.userId,
      amount: -amount,
      crypto: fromKey,
      type: 'exchange_out',
      status: 'completed'
    });
    await tx.save();
    const txIn = new Transaction({
      userId: req.userId,
      amount: receivedAmount,
      crypto: toKey,
      type: 'exchange_in',
      status: 'completed'
    });
    await txIn.save();

    res.json({ message: 'Troca realizada' });
  } catch (err) {
    res.status(500).json({ error: 'Erro na troca' });
  }
};

exports.webhook = async (req, res) => {
  const signature = req.headers['x-nowpayments-sig'];
  if (!signature) return res.status(400).send();

  const sortedBody = Object.keys(req.body).sort().reduce((acc, key) => {
    acc[key] = req.body[key];
    return acc;
  }, {});
  const hmac = crypto.createHmac('sha512', process.env.NOWPAYMENTS_IPN_SECRET);
  hmac.update(JSON.stringify(sortedBody));
  const calculated = hmac.digest('hex');

  if (signature !== calculated) return res.status(400).send();

  const body = req.body;
  const status = body.payment_status || body.payout_status;
  const order_id = body.order_id;
  const type = body.payment_status ? 'deposit' : (body.payout_status ? 'withdraw' : null);

  if (!type || !order_id) return res.status(400).send();

  if (status === 'finished' || status === 'failed') {
    const userId = order_id;
    const balance = await Balance.findOne({ userId });

    if (balance) {
      if (type === 'deposit' && status === 'finished') {
        const payCurrency = body.pay_currency;
        const amount = body.actually_paid || body.pay_amount;
        const balanceKey = reverseMap[payCurrency];
        if (balanceKey && amount) {
          balance.balances[balanceKey] += Number(amount);
          await balance.save();
        }
      } else if (type === 'withdraw' && status === 'failed') {
        // Adiciona de volta se falhar
        const payoutCurrency = body.withdrawals?.[0]?.currency || body.currency;
        const amount = body.withdrawals?.[0]?.amount || body.amount;
        const balanceKey = reverseMap[payoutCurrency];
        if (balanceKey && amount) {
          balance.balances[balanceKey] += Number(amount);
          await balance.save();
        }
      }
    }

    // Atualiza status da tx (assume uma pending por type por user)
    await Transaction.updateOne({ userId, type, status: 'pending' }, { status });
  }

  res.status(200).send();
};