import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../../services/api';
import { Button } from '../../components/ui/Button';
import { validateRequired, validatePrice } from '../../utils/validators';
import { ArrowLeft, Save, Plus, Edit } from 'lucide-react';
import { Spinner } from '../../components/ui/Spinner';

export const ProductForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: '',
    description: '',
    image: ''
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isEdit) {
      const fetchProduct = async () => {
        try {
          const res = await api.getProduct(id);
          const p = res.data;
          setFormData({
            title: p.title || '',
            price: p.price || '',
            category: p.category || '',
            description: p.description || '',
            image: p.image || ''
          });
        } catch (err) {
          alert('Failed to load product');
          navigate('/admin/products');
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [id, isEdit, navigate]);

  const validate = () => {
    const newErrors = {};
    if (!validateRequired(formData.title)) newErrors.title = 'Title is required';
    if (!validatePrice(formData.price)) newErrors.price = 'Valid price is required';
    if (!validateRequired(formData.category)) newErrors.category = 'Category is required';
    if (!validateRequired(formData.description)) newErrors.description = 'Description is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setSubmitting(true);
      if (isEdit) {
        await api.updateProduct(id, formData);
      } else {
        await api.createProduct(formData);
      }
      navigate('/admin/products');
    } catch (err) {
      setErrors({ form: err.error || 'Failed to save product' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="min-h-[50vh] flex items-center justify-center"><Spinner /></div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 w-full flex-grow">
      <Link to="/admin/products" className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-blue-600 mb-8 transition-colors group">
        <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
      </Link>

      <div className="bg-white p-8 sm:p-12 rounded-[2rem] shadow-xl border border-gray-100">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-10 tracking-tight flex items-center gap-3">
          <div className="bg-blue-50 p-3 rounded-2xl text-blue-600">
            {isEdit ? <Edit className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
          </div>
          {isEdit ? 'Edit Product' : 'Create New Product'}
        </h1>

        {errors.form && (
          <div className="bg-red-50 text-red-700 p-4 rounded-xl text-sm mb-8 border border-red-200 font-medium flex items-center shadow-sm">
            <svg className="h-5 w-5 mr-3 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {errors.form}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Product Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={`w-full px-4 py-3.5 rounded-xl border ${errors.title ? 'border-red-500 bg-red-50 focus:ring-red-500' : 'border-gray-200 bg-gray-50 focus:border-blue-500 focus:bg-white'} focus:outline-none focus:ring-2 transition-all shadow-sm`}
              placeholder="e.g. Classic Watch"
            />
            {errors.title && <p className="mt-2 text-sm text-red-600 font-medium">{errors.title}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Price ($)</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-gray-500 font-bold">$</span>
                </div>
                <input
                  type="number"
                  name="price"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={handleChange}
                  className={`w-full pl-8 pr-4 py-3.5 rounded-xl border ${errors.price ? 'border-red-500 bg-red-50 focus:ring-red-500' : 'border-gray-200 bg-gray-50 focus:border-blue-500 focus:bg-white'} focus:outline-none focus:ring-2 transition-all shadow-sm`}
                  placeholder="0.00"
                />
              </div>
              {errors.price && <p className="mt-2 text-sm text-red-600 font-medium">{errors.price}</p>}
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`w-full px-4 py-3.5 rounded-xl border ${errors.category ? 'border-red-500 bg-red-50 focus:ring-red-500' : 'border-gray-200 bg-gray-50 focus:border-blue-500 focus:bg-white'} focus:outline-none focus:ring-2 transition-all shadow-sm`}
                placeholder="e.g. electronics"
              />
              {errors.category && <p className="mt-2 text-sm text-red-600 font-medium">{errors.category}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Image URL (Optional)</label>
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all shadow-sm"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
            <textarea
              name="description"
              rows={5}
              value={formData.description}
              onChange={handleChange}
              className={`w-full px-4 py-3.5 rounded-xl border ${errors.description ? 'border-red-500 bg-red-50 focus:ring-red-500' : 'border-gray-200 bg-gray-50 focus:border-blue-500 focus:bg-white'} focus:outline-none focus:ring-2 transition-all resize-none shadow-sm`}
              placeholder="Describe the product in detail..."
            />
            {errors.description && <p className="mt-2 text-sm text-red-600 font-medium">{errors.description}</p>}
          </div>

          <div className="pt-8 border-t border-gray-100 flex justify-end gap-4 mt-10">
            <Link to="/admin/products">
              <Button type="button" variant="outline" className="py-4 px-8 h-auto rounded-xl font-bold text-gray-700 border-gray-300 hover:bg-gray-50 shadow-sm">Cancel</Button>
            </Link>
            <Button type="submit" disabled={submitting} className="py-4 px-10 h-auto rounded-xl font-bold flex items-center bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
              <Save className="mr-2 h-5 w-5" /> {submitting ? 'Saving...' : 'Save Product'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

