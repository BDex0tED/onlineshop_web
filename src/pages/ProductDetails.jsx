import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useCart } from '../context/CartContext';
import { Spinner } from '../components/ui/Spinner';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { Button } from '../components/ui/Button';
import { ShoppingCart, ArrowLeft, Star, Share2 } from 'lucide-react';

export const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  const fetchProduct = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.getProduct(id);
      setProduct(res.data);
    } catch (err) {
      setError(err.message || 'Failed to fetch product details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  if (loading) return <div className="min-h-[70vh] flex items-center justify-center bg-gray-50"><Spinner /></div>;
  if (error) return <div className="max-w-4xl mx-auto py-20 px-4 flex-grow bg-gray-50"><ErrorMessage message={error} onRetry={fetchProduct} /></div>;
  if (!product) return null;

  return (
    <div className="bg-gray-50 flex-grow py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/products" className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-blue-600 mb-8 transition-colors group bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200">
          <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Back to Shop
        </Link>

        <div className="bg-white rounded-[2rem] shadow-sm border border-gray-200 overflow-hidden text-left">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div className="p-10 lg:p-16 flex items-center justify-center bg-white border-b lg:border-b-0 lg:border-r border-gray-100 relative min-h-[400px]">
              {product.isCustom && (
                <span className="absolute top-8 left-8 bg-amber-100 text-amber-800 text-sm font-black tracking-widest uppercase px-4 py-1.5 rounded-lg shadow-sm border border-amber-200 z-10">
                  Custom
                </span>
              )}
              <div className="absolute top-8 right-8">
                <button className="h-12 w-12 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-gray-500 hover:text-blue-600 transition-colors border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
              <img 
                src={product.image || 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?q=80&w=600&auto=format&fit=crop'} 
                alt={product.title} 
                className="max-w-full max-h-[500px] object-contain drop-shadow-xl hover:scale-105 transition-transform duration-700 relative z-0"
              />
            </div>
            <div className="p-10 lg:p-16 flex flex-col justify-center bg-gray-50/30">
              <div className="uppercase tracking-widest text-xs font-black text-blue-600 mb-4 bg-blue-50 inline-block px-3 py-1 rounded-md self-start">
                {product.category}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-6 tracking-tight leading-tight">
                {product.title}
              </h1>
              
              {product.rating && (
                <div className="flex items-center mb-8 bg-white w-fit px-4 py-2 rounded-xl shadow-sm border border-gray-100">
                  <div className="flex text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-5 w-5 ${i < Math.round(product.rating.rate) ? 'fill-current' : 'text-gray-200'}`} />
                    ))}
                  </div>
                  <span className="ml-3 text-sm text-gray-600 font-bold">{product.rating.rate} <span className="text-gray-400 font-normal">({product.rating.count} reviews)</span></span>
                </div>
              )}
              
              <div className="mb-10">
                <p className="text-5xl font-black text-gray-900 tracking-tight">
                  <span className="text-2xl text-gray-400 vertical-align-top mr-1 font-bold">$</span>
                  {Number(product.price).toFixed(2)}
                </p>
                <p className="text-sm text-green-600 font-bold mt-2 flex items-center">
                  <span className="h-2 w-2 bg-green-500 rounded-full mr-2"></span>
                  In stock and ready to ship
                </p>
              </div>
              
              <div className="prose prose-blue max-w-none text-gray-600 text-lg leading-relaxed mb-12">
                <p>{product.description || "Premium quality custom product designed with exceptional attention to detail. Experience unparalleled craftsmanship and superior materials tailored for your everyday needs."}</p>
              </div>
              
              <div className="mt-auto pt-8 border-t border-gray-200">
                <Button onClick={() => addToCart(product)} size="lg" className="w-full sm:w-auto min-w-[250px] text-lg py-5 h-auto rounded-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all font-bold group">
                  <ShoppingCart className="mr-3 h-5 w-5 group-hover:scale-110 transition-transform" /> Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
