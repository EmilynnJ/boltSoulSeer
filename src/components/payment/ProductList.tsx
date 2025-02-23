import React, { useEffect, useState } from 'react';
import { Product, Price, fetchProducts, fetchPrices } from '../../lib/stripe';
import { ShoppingCart, Star } from 'lucide-react';

interface ProductWithPrice extends Product {
  prices: Price[];
}

const ProductList = () => {
  const [products, setProducts] = useState<ProductWithPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const productsData = await fetchProducts();
      const productsWithPrices = await Promise.all(
        productsData.map(async (product) => {
          const prices = await fetchPrices(product.id);
          return { ...product, prices };
        })
      );
      setProducts(productsWithPrices);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500 mx-auto"></div>
        <p className="mt-4">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 text-red-500">
        <p>Error loading products: {error}</p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product) => (
        <div key={product.id} className="bg-black/60 backdrop-blur-sm rounded-lg overflow-hidden">
          {product.images[0] && (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
          )}
          <div className="p-6">
            <h3 className="text-2xl mb-2">{product.name}</h3>
            <p className="text-white/80 mb-4">{product.description}</p>
            
            {product.prices.map((price) => (
              <div key={price.id} className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-xl font-bold">
                    ${(price.unit_amount / 100).toFixed(2)}
                  </p>
                  {price.recurring && (
                    <p className="text-white/60 text-sm">
                      per {price.recurring.interval}
                    </p>
                  )}
                </div>
                <button className="btn-primary flex items-center gap-2">
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;