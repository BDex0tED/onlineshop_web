import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="flex-grow bg-gray-50 py-24 px-4 flex flex-col items-center justify-center">
        <div className="bg-white p-12 rounded-[2rem] border border-gray-100 shadow-sm text-center max-w-lg w-full">
          <div className="inline-flex items-center justify-center h-24 w-24 bg-gray-50 rounded-full mb-8 border-8 border-white shadow-sm">
            <ShoppingBag className="h-10 w-10 text-gray-400" />
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-4 tracking-tight">Your cart is empty</h2>
          <p className="text-gray-500 text-lg mb-10 leading-relaxed">
            Looks like you haven't added anything to your cart yet. Let's fix that!
          </p>
          <Link to="/products">
            <Button size="lg" className="w-full font-bold py-4 h-auto rounded-xl shadow-md text-lg">
              Start Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-gray-50 flex-grow w-full">
      <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight mb-10">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="flex-1">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
            <ul className="divide-y divide-gray-100">
              {cart.map(item => (
                <li key={item.id} className="p-6 sm:p-8 flex flex-col sm:flex-row gap-8 hover:bg-gray-50/50 transition-colors group">
                  <div className="w-full sm:w-40 h-40 flex-shrink-0 bg-white rounded-2xl border border-gray-100 p-4 relative flex items-center justify-center group-hover:border-blue-200 transition-colors">
                    {item.isCustom && (
                      <span className="absolute -top-3 -right-3 bg-amber-100 text-amber-800 text-xs font-black uppercase px-2 py-1 rounded shadow-sm border border-amber-200">
                        Custom
                      </span>
                    )}
                    <img 
                      src={item.image || 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?q=80&w=200&auto=format&fit=crop'} 
                      alt={item.title} 
                      className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start gap-4">
                      <Link to={`/products/${item.id}`} className="hover:text-blue-600 transition-colors pr-6">
                        <h3 className="text-xl font-bold text-gray-900 leading-tight mb-1">{item.title}</h3>
                        <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">{item.category}</p>
                      </Link>
                      <p className="text-2xl font-black text-gray-900 shrink-0">${Number(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    
                    <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center border-2 border-gray-200 rounded-xl bg-white overflow-hidden shadow-sm">
                        <button 
                          className="px-4 py-2 text-gray-500 hover:bg-gray-50 hover:text-black font-bold text-xl transition-colors focus:outline-none focus:bg-gray-100"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          -
                        </button>
                        <span className="px-4 py-2 font-black text-gray-900 min-w-[3rem] text-center border-x-2 border-gray-200 text-lg">
                          {item.quantity}
                        </span>
                        <button 
                          className="px-4 py-2 text-gray-500 hover:bg-gray-50 hover:text-black font-bold text-xl transition-colors focus:outline-none focus:bg-gray-100"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-600 flex items-center gap-2 font-bold px-4 py-2 rounded-xl hover:bg-red-50 transition-colors focus:outline-none focus:ring-2 focus:ring-red-100"
                      >
                        <Trash2 className="h-5 w-5" />
                        <span className="hidden sm:inline">Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:w-[420px] shrink-0">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 sm:p-10 sticky top-24">
            <h2 className="text-2xl font-black text-gray-900 mb-8 tracking-tight">Order Summary</h2>
            <div className="space-y-5 text-lg text-gray-600 mb-8 pb-8 border-b border-gray-100">
              <div className="flex justify-between font-medium">
                <p>Subtotal ({cart.reduce((a, b) => a + b.quantity, 0)} items)</p>
                <p className="text-gray-900 font-bold">${cartTotal.toFixed(2)}</p>
              </div>
              <div className="flex justify-between font-medium items-center">
                <p>Shipping estimate</p>
                <p className="bg-green-100 text-green-800 text-sm font-black px-3 py-1 rounded-full uppercase tracking-wider">Free</p>
              </div>
              <div className="flex justify-between font-medium">
                <p>Tax estimate</p>
                <p className="text-gray-900 font-bold">${(cartTotal * 0.08).toFixed(2)}</p>
              </div>
            </div>
            <div className="flex justify-between items-end mb-10">
              <p className="text-xl font-bold text-gray-900">Total</p>
              <p className="text-4xl font-black text-gray-900 tracking-tight">${(cartTotal * 1.08).toFixed(2)}</p>
            </div>
            <Button 
              className="w-full text-lg py-5 h-auto rounded-2xl shadow-xl hover:shadow-2xl font-black bg-blue-600 hover:bg-blue-700 hover:-translate-y-1 transition-all flex items-center justify-center group"
              onClick={() => {
                alert('Checkout successful! Mock purchase complete.');
                clearCart();
              }}
            >
              Checkout <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <button 
              onClick={clearCart}
              className="w-full mt-6 py-3 font-bold text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors focus:outline-none"
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
