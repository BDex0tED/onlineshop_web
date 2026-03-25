import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Store, ShoppingCart, LogOut, PackageSearch } from 'lucide-react';
import { Button } from './ui/Button';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartItemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors group">
            <div className="bg-blue-600 p-1.5 rounded-lg text-white group-hover:bg-blue-700 transition-colors">
              <Store className="h-5 w-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">OnlineShop</span>
          </Link>

          <div className="hidden md:flex gap-8 items-center flex-1 justify-center ml-8">
            <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Home</Link>
            <Link to="/products" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Shop</Link>
          </div>

          <div className="flex items-center gap-5">
            <Link to="/cart" className="relative group p-2">
              <ShoppingCart className="h-6 w-6 text-gray-600 group-hover:text-blue-600 transition-colors" />
              {cartItemCount > 0 ? (
                <span className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm ring-2 ring-transparent group-hover:ring-blue-100 transition-all">
                  {cartItemCount}
                </span>
              ) : null}
            </Link>
            
            <div className="h-6 w-px bg-gray-200"></div>
            
            {user ? (
              <div className="flex items-center gap-3">
                {user.role === 'admin' && (
                  <Link to="/admin/products" className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-blue-600 bg-gray-50 hover:bg-blue-50 px-3 py-1.5 rounded-md transition-colors">
                    <PackageSearch size={16} />
                    <span className="hidden lg:inline">Admin</span>
                  </Link>
                )}
                <Button variant="ghost" size="sm" onClick={handleLogout} className="flex items-center gap-2 text-gray-600 group hover:bg-red-50 hover:text-red-600">
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Log out</span>
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => navigate('/login')} className="hidden sm:inline-flex rounded-lg">
                  Log in
                </Button>
                <Button size="sm" onClick={() => navigate('/register')} className="rounded-lg shadow-sm hover:shadow-md transition-all">
                  Sign up
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
