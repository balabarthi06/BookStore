import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { cartApi } from '../services/cartApi.js';
import { useAuth } from './AuthContext.jsx';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState({ items: [], subtotal: 0, delivery: 0, tax: 0, total: 0 });
  const [loading, setLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message, type = 'success') => {
    setToastMessage({ message, type });
    setTimeout(() => setToastMessage(null), 3500);
  };

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart({ items: [], subtotal: 0, delivery: 0, tax: 0, total: 0 });
      return;
    }
    setLoading(true);
    try {
      const res = await cartApi.getCart();
      if (res.success && res.data) {
        setCart(res.data);
      }
    } catch (err) {
      console.error('Failed to fetch cart:', err.message);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (bookId, quantity = 1) => {
    if (!isAuthenticated) {
      showToast('Please sign in to add items to your cart.', 'error');
      return false;
    }
    try {
      const res = await cartApi.addToCart(bookId, quantity);
      if (res.success) {
        showToast('Book added to your cart!');
        await fetchCart();
        return true;
      }
    } catch (err) {
      showToast(err.message, 'error');
      return false;
    }
  };

  const updateQuantity = async (cartItemId, quantity) => {
    try {
      const res = await cartApi.updateCartItem(cartItemId, quantity);
      if (res.success) {
        await fetchCart();
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      const res = await cartApi.removeFromCart(cartItemId);
      if (res.success) {
        showToast('Item removed from cart.');
        await fetchCart();
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const clearCart = async () => {
    try {
      await cartApi.clearCart();
      await fetchCart();
    } catch (err) {
      console.error('Failed to clear cart:', err.message);
    }
  };

  const cartCount = cart.items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        loading,
        toastMessage,
        showToast,
        fetchCart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
