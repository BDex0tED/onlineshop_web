import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { Button } from '../../components/ui/Button';
import { Spinner } from '../../components/ui/Spinner';
import { ErrorMessage } from '../../components/ui/ErrorMessage';
import { Plus, Edit, Trash2, PackageSearch } from 'lucide-react';

export const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.getProducts();
      // Only filter out FakeStore products that have been explicitly 'deleted' locally if I had implemented that perfectly,
      // but my api.js handles returning the valid product list using merged data.
      setProducts(res.data);
    } catch (err) {
      setError(err.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    
    try {
      await api.deleteProduct(id);
      setProducts(prev => prev.filter(p => String(p.id) !== String(id)));
    } catch (err) {
      alert(err.error || 'Failed to delete product');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-gray-50 flex-grow w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
            <PackageSearch className="h-8 w-8 text-blue-600" /> Admin Dashboard
          </h1>
          <p className="mt-2 text-gray-600 font-medium">Manage your product catalog</p>
        </div>
        <Link to="/admin/products/new">
          <Button className="font-bold py-3 shadow-md hover:shadow-lg flex items-center rounded-xl bg-blue-600 hover:bg-blue-700">
            <Plus className="mr-2 h-5 w-5" /> Add New Product
          </Button>
        </Link>
      </div>

      {loading ? (
        <Spinner />
      ) : error ? (
        <ErrorMessage message={error} onRetry={fetchProducts} />
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50/80">
                <tr>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Product</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Category</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Price</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                  <th scope="col" className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-14 w-14 flex-shrink-0 bg-white rounded-xl border border-gray-100 p-1.5 shadow-sm">
                          <img className="h-full w-full object-contain" src={product.image || 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?q=80&w=100&auto=format&fit=crop'} alt="" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-bold text-gray-900 max-w-[250px] truncate">{product.title}</div>
                          <div className="text-xs font-medium text-gray-400 mt-1">ID: {product.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-3 py-1.5 inline-flex text-xs leading-5 font-bold rounded-md bg-blue-50 text-blue-700 capitalize border border-blue-100 shadow-sm">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-black text-gray-900">
                      ${Number(product.price).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {product.isCustom ? (
                        <span className="px-3 py-1.5 inline-flex text-xs leading-5 font-bold rounded-md bg-amber-50 text-amber-800 border border-amber-200 shadow-sm">Custom</span>
                      ) : (
                        <span className="px-3 py-1.5 inline-flex text-xs leading-5 font-bold rounded-md bg-gray-50 text-gray-600 border border-gray-200 shadow-sm">Standard</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end gap-2">
                        <Link to={`/admin/products/${product.id}/edit`} className="text-blue-600 hover:text-white bg-blue-50 hover:bg-blue-600 p-2.5 rounded-lg transition-colors border border-blue-100 hover:border-blue-600 shadow-sm">
                          <Edit className="h-4 w-4" />
                        </Link>
                        <button 
                          onClick={() => handleDelete(product.id)}
                          className="text-red-600 hover:text-white bg-red-50 hover:bg-red-600 p-2.5 rounded-lg transition-colors border border-red-100 hover:border-red-600 shadow-sm focus:outline-none"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
