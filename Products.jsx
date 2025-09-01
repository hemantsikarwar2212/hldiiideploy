
import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { useApp } from '../context/AppContext';

const Products = () => {
  const { user } = useApp();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInvest = async (productId) => {
    try {
      const response = await fetch('/api/products/invest', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ productId })
      });
      
      if (response.ok) {
        alert('Investment successful!');
        // Refresh user data or navigate to dashboard
      } else {
        const error = await response.json();
        alert(error.message);
      }
    } catch (error) {
      console.error('Investment error:', error);
      alert('Investment failed. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-lg">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-center mb-6">Investment Products</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            onInvest={() => handleInvest(product._id)}
          />
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center text-gray-500 mt-8">
          No products available at the moment.
        </div>
      )}

      {/* Bottom spacing for fixed navigation */}
      <div className="h-20"></div>
    </div>
  );
};

export default Products;
