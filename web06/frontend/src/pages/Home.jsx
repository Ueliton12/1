// src/pages/Home.jsx
// (Não modificado, pois saldo não é exibido aqui; sincronizado via contexto se necessário)
import React, { useState, useEffect } from 'react';
import axios from '../config/axios';

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('/api/products');
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 pt-16">
      <div className="p-6">
        <h1 className="text-3xl font-bold text-white mb-8 text-center">Produtos Disponíveis</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product._id} className="bg-gray-800 p-4 rounded shadow-lg">
              <img src={product.imageUrl} alt={product.name} className="w-45 h-45 mx-auto mb-4" />
              <h2 className="text-xl text-white font-bold">{product.name}</h2>
              <p className="text-white">Valor: {product.value}</p>
            </div>
          ))}
        </div>
        {products.length === 0 && <p className="text-white text-center">Nenhum produto disponível.</p>}
      </div>
    </div>
  );
};

export default Home;