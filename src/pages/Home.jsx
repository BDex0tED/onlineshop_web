import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/ui/Button';
import { Spinner } from '../components/ui/Spinner';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { ArrowRight, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';

export const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFeatured = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.getProducts();
      // take first 4 as featured
      setFeatured(res.data.slice(0, 4));
    } catch (err) {
      setError(err.message || 'Failed to fetch featured products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFeatured();
  }, [fetchFeatured]);

  return (
    <div className="flex flex-col flex-grow">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1920&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6">
            Elevate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-200">Style.</span>
          </h1>
          <p className="mt-4 text-xl sm:text-2xl text-blue-100 max-w-3xl mx-auto mb-10 opacity-90 font-light">
            Discover the latest trends in fashion, electronics, and exclusive gear. 
            Premium quality meets unbeatable prices.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/products">
              <Button size="lg" className="bg-white text-blue-800 hover:bg-blue-50 hover:text-blue-900 font-bold px-10 py-4 h-auto text-lg rounded-full shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
                Shop Now <ArrowRight className="ml-2 h-5 w-5 inline" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white shrink-0 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-gray-50 hover:bg-blue-50 hover:shadow-md transition-all duration-300 border border-transparent hover:border-blue-100">
              <div className="bg-blue-100 p-5 rounded-full text-blue-600 mb-6 shadow-sm">
                <Truck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Free Shipping</h3>
              <p className="text-gray-600 leading-relaxed">On all orders over $50. Fast and reliable delivery right to your door within 2-3 business days.</p>
            </div>
            <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-gray-50 hover:bg-blue-50 hover:shadow-md transition-all duration-300 border border-transparent hover:border-blue-100">
              <div className="bg-blue-100 p-5 rounded-full text-blue-600 mb-6 shadow-sm">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Secure Payments</h3>
              <p className="text-gray-600 leading-relaxed">100% secure checkout process. Your data is protected by industry-leading 256-bit encryption.</p>
            </div>
            <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-gray-50 hover:bg-blue-50 hover:shadow-md transition-all duration-300 border border-transparent hover:border-blue-100">
              <div className="bg-blue-100 p-5 rounded-full text-blue-600 mb-6 shadow-sm">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Premium Quality</h3>
              <p className="text-gray-600 leading-relaxed">We carefully select every item to ensure the highest standards of materials and craftsmanship.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 flex-grow bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end mb-12 gap-4 text-center sm:text-left">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Featured Products</h2>
              <p className="mt-3 text-lg text-gray-600">Handpicked selections just for you.</p>
            </div>
            <Link to="/products" className="hidden sm:inline-flex text-blue-600 font-semibold hover:text-blue-800 transition-colors items-center bg-blue-50 px-5 py-2.5 rounded-full hover:bg-blue-100">
              View All <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <Spinner />
          ) : error ? (
            <ErrorMessage message={error} onRetry={fetchFeatured} />
          ) : featured.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
              <ShoppingBag className="h-16 w-16 mx-auto text-gray-300 mb-4" />
              <p className="text-xl text-gray-500 font-medium">No featured products found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featured.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          
          <div className="mt-12 sm:hidden text-center">
            <Link to="/products">
              <Button variant="outline" className="w-full py-3 h-auto rounded-xl font-semibold border-gray-300">View All Products</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
