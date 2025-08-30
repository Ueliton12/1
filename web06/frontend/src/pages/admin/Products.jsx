import React, { useState, useRef } from 'react';
import axios from '../../config/axios';
import Cropper from 'react-cropper';
import toast from 'react-hot-toast';
import 'cropperjs/dist/cropper.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [image, setImage] = useState(null);
  const [cropper, setCropper] = useState(null);
  const [useUrl, setUseUrl] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [name, setName] = useState('');
  const [value, setValue] = useState('');
  const fileInputRef = useRef();

  // Fetch products on mount
  React.useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('/products');
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const getCropData = async () => {
    if (cropper) {
      const croppedCanvas = cropper.getCroppedCanvas({ width: 180, height: 180 });
      croppedCanvas.toBlob(async (blob) => {
        const formData = new FormData();
        formData.append('image', blob, 'product.jpg');
        formData.append('name', name);
        formData.append('value', value);
        try {
          await axios.post('/products', formData, {
            headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${localStorage.getItem('adminToken')}` }
          });
          fetchProducts();
          resetForm();
        } catch (err) {
          console.error(err);
          toast.error(err.response?.data?.message || 'Erro ao criar produto');  // Mostra erro (ex: 'Acesso negado')
        }
      });
    }
  };

  const handleUrlSubmit = async () => {
    try {
      await axios.post('/products', { imageUrl, name, value }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('adminToken')}` }
      });
      fetchProducts();
      resetForm();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Erro ao criar produto via URL');
    }
  };

  const deleteProduct = async (id) => {
    try {
      await axios.delete(`/products/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('adminToken')}` }
      });
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const resetForm = () => {
    setImage(null);
    setImageUrl('');
    setName('');
    setValue('');
    setUseUrl(false);
    fileInputRef.current.value = '';
  };

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-8">Gerenciar Produtos</h1>
      
      <div className="mb-8">
        <label className="block mb-2">Nome do Produto</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 bg-gray-800 rounded" />
        
        <label className="block mb-2 mt-4">Valor</label>
        <input type="number" value={value} onChange={(e) => setValue(e.target.value)} className="w-full p-2 bg-gray-800 rounded" />
        
        <div className="mt-4">
          <label>
            <input type="checkbox" checked={useUrl} onChange={() => setUseUrl(!useUrl)} />
            Usar URL em vez de upload
          </label>
        </div>
        
        {useUrl ? (
          <>
            <label className="block mb-2 mt-4">URL da Imagem</label>
            <input type="text" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="w-full p-2 bg-gray-800 rounded" />
            <button onClick={handleUrlSubmit} className="mt-4 bg-green-600 p-2 rounded">Adicionar Produto via URL</button>
          </>
        ) : (
          <>
            <label className="block mb-2 mt-4">Upload de Imagem (será cortada para 180x180)</label>
            <input type="file" ref={fileInputRef} onChange={handleImageChange} className="mb-4" />
            {image && (
              <>
                <Cropper
                  style={{ height: 400, width: '100%' }}
                  zoomTo={0.5}
                  initialAspectRatio={1}
                  aspectRatio={1}
                  preview=".img-preview"
                  src={image}
                  viewMode={1}
                  minCropBoxHeight={180}
                  minCropBoxWidth={180}
                  background={false}
                  responsive={true}
                  autoCropArea={1}
                  checkOrientation={false}
                  onInitialized={(instance) => setCropper(instance)}
                  guides={true}
                />
                <button onClick={getCropData} className="mt-4 bg-green-600 p-2 rounded">Adicionar Produto</button>
              </>
            )}
          </>
        )}
      </div>
      
      <h2 className="text-2xl mb-4">Produtos Existentes</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product._id} className="bg-gray-800 p-4 rounded">
            <img src={product.imageUrl} alt={product.name} className="w-45 h-45 mb-2" /> {/* 180x180 */}
            <h3>{product.name}</h3>
            <p>Valor: {product.value}</p>
            <button onClick={() => deleteProduct(product._id)} className="bg-red-600 p-2 rounded mt-2">Deletar</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;