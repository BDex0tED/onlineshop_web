import { useState, useEffect, useMemo, useCallback } from 'react';
import { api } from '../services/api';
import { ProductCard } from '../components/ProductCard';
import { Spinner } from '../components/ui/Spinner';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { Search, SlidersHorizontal } from 'lucide-react';

export const Shop = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters and Sort State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('default');

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [productsRes, categoriesRes] = await Promise.all([
        api.getProducts(),
        api.getCategories()
      ]);
      
      const customProducts = productsRes.data.filter(p => p.isCustom);
      const customCategories = [...new Set(customProducts.map(p => p.category))];
      const mergedCategories = [...new Set([...categoriesRes.data, ...customCategories])];

      setProducts(productsRes.data);
      setCategories(mergedCategories);
    } catch (err) {
      setError(err.message || 'Failed to fetch shop data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery.trim() !== '') {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(lowerQuery) || 
        (p.description && p.description.toLowerCase().includes(lowerQuery))
      );
    }

    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (sortOrder === 'price_asc') {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortOrder === 'price_desc') {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    }

    return result;
  }, [products, searchQuery, selectedCategory, sortOrder]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col flex-grow bg-gray-50/30">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Shop All</h1>
          <p className="mt-2 text-lg text-gray-600">Find what you love from our extensive collection.</p>
        </div>
        
        <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
          <div className="relative w-full sm:w-80">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search products..."
              className="block w-full pl-12 pr-4 py-3.5 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="w-full lg:w-72 shrink-0 space-y-8 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm h-fit sticky top-24">
          <div className="flex items-center gap-2 mb-2 pb-4 border-b border-gray-100">
            <SlidersHorizontal className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-bold text-gray-900 tracking-tight">Filters</h2>
          </div>
          
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Categories</h3>
            <div className="space-y-3">
              <label className="flex items-center group cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  value="all"
                  checked={selectedCategory === 'all'}
                  onChange={() => setSelectedCategory('all')}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 cursor-pointer"
                />
                <span className={`ml-3 text-sm transition-colors ${selectedCategory === 'all' ? 'text-blue-600 font-bold' : 'text-gray-600 font-medium group-hover:text-gray-900'}`}>
                  All Categories
                </span>
              </label>
              {categories.map(category => (
                <label key={category} className="flex items-center group cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    value={category}
                    checked={selectedCategory === category}
                    onChange={() => setSelectedCategory(category)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 cursor-pointer"
                  />
                  <span className={`ml-3 text-sm capitalize transition-colors ${selectedCategory === category ? 'text-blue-600 font-bold' : 'text-gray-600 font-medium group-hover:text-gray-900'}`}>
                    {category}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Sort By Price</h3>
            <div className="relative">
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="appearance-none block w-full pl-4 pr-10 py-3 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-xl font-medium shadow-sm bg-gray-50 border cursor-pointer hover:bg-gray-100 transition-colors"
              >
                <option value="default">Default Sort</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="mt-20"><Spinner /></div>
          ) : error ? (
            <ErrorMessage message={error} onRetry={fetchData} />
          ) : filteredAndSortedProducts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-gray-200 shadow-sm flex flex-col items-center">
              <div className="bg-gray-50 p-6 rounded-full mb-6">
                <Search className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight">No products found</h3>
              <p className="text-lg text-gray-500 mb-8 max-w-sm">Try adjusting your search or filter criteria to find what you're looking for.</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setSortOrder('default'); }}
                className="text-blue-600 font-bold hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-6 py-3 rounded-full transition-colors focus:ring-4 focus:ring-blue-100 outline-none"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
              {filteredAndSortedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
