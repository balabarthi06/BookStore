import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import { CartItem } from '../../components/cart/CartItem.jsx';
import { OrderSummary } from '../../components/cart/OrderSummary.jsx';
import { ShoppingCart, ArrowLeft, Trash2 } from 'lucide-react';

export const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  if (cart.items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 bg-amber-50 text-[#b8380e] rounded-full flex items-center justify-center mx-auto border border-amber-100">
          <ShoppingCart className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-black text-slate-900">Your Shopping Cart is Empty</h1>
        <p className="text-sm text-slate-500 max-w-sm mx-auto">
          Explore our collection of bestselling books and add your favorites to your cart.
        </p>
        <Link
          to="/books"
          className="inline-flex items-center gap-2 bg-[#b8380e] hover:bg-[#9c2f0b] text-white font-bold px-6 py-3 rounded-2xl shadow-xs transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Browse Catalog</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Your Shopping Cart
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {cart.items.length} item{cart.items.length > 1 ? 's' : ''} in your cart
          </p>
        </div>

        <button
          onClick={clearCart}
          className="text-xs font-bold text-rose-600 hover:text-rose-800 flex items-center gap-1 bg-rose-50 px-3 py-1.5 rounded-lg border border-rose-100"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Cart</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-4">
          {cart.items.map((it) => (
            <CartItem
              key={it.id}
              item={it}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
            />
          ))}
        </div>

        <div className="lg:col-span-4 sticky top-24">
          <OrderSummary
            cart={cart}
            onCheckout={() => navigate('/checkout')}
            checkoutText="Proceed to Checkout"
          />
        </div>
      </div>
    </div>
  );
};
