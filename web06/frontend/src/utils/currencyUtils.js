// src/utils/currencyUtils.js (Novo, opcional)
export const fetchRates = async (cryptos, vsCurrency) => {
  try {
    const response = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${cryptos.join(',')}&vs_currencies=${vsCurrency}`
    );
    return await response.json();
  } catch (error) {
    console.error('Error fetching rates:', error);
    return {};
  }
};

export const convertBalance = (cryptoBal, rate) => {
  return cryptoBal * (rate || 1);
};