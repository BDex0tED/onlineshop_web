import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Button } from './ui/Button';
import { ShoppingCart } from 'lucide-react';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group border border-gray-200 rounded-2xl overflow-hidden bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      <Link to={`/products/${product.id}`} className="relative h-64 overflow-hidden block bg-white p-6">
        <img 
          src={product.image || 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?q=80&w=400&auto=format&fit=crop'} 
          alt={product.title} 
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />
        {product.isCustom && (
          <span className="absolute top-4 right-4 bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded-md shadow-sm border border-amber-200">
            Custom
          </span>
        )}
      </Link>
      
      <div className="p-5 flex flex-col flex-grow border-t border-gray-100">
        <p className="text-sm text-gray-500 mb-2 capitalize font-medium">{product.category}</p>
        <Link to={`/products/${product.id}`} className="block mb-3 flex-grow">
          <h3 className="font-semibold text-gray-900 line-clamp-2 hover:text-blue-600 transition-colors leading-tight">
            {product.title}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          <span className="text-xl font-bold tracking-tight text-gray-900">${Number(product.price).toFixed(2)}</span>
          <Button 
            onClick={() => addToCart(product)} 
            size="icon"
            className="rounded-full flex items-center justify-center transform active:scale-90 transition-transform bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white"
            title="Add to Cart"
          >
            <ShoppingCart size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
};
