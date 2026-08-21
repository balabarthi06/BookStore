import React, { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Shield, Menu, X, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

export const UserLayout = () => {
  const { currentUser, isAuthenticated, isAdmin, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            
            <Link to="/" className="flex items-center gap-2 flex-shrink-0 group">
              <span className="font-extrabold text-2xl tracking-tight text-[#b8380e] group-hover:text-[#9c2f0b] transition-colors">
                NoolNest
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <Link to="/books" className="text-sm font-medium text-slate-600 hover:text-[#b8380e]">
                Catalog
              </Link>
              
              {isAuthenticated && (
                <Link to="/orders" className="text-sm font-medium text-slate-600 hover:text-[#b8380e] flex items-center gap-1.5">
                  <Package className="w-4 h-4" />
                  My Orders
                </Link>
              )}

              {isAdmin && (
                <Link to="/admin/dashboard" className="text-sm font-medium text-amber-900 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-lg border border-amber-200/80 flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-[#b8380e]" />
                  Admin Portal
                </Link>
              )}

              <Link
                to="/cart"
                className="relative inline-flex items-center gap-2 bg-[#b8380e] hover:bg-[#9c2f0b] text-white text-sm font-medium px-4 py-2 rounded-lg shadow-xs"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Cart</span>
                {cartCount > 0 && (
                  <span className="ml-1 bg-white text-[#b8380e] text-xs font-bold px-1.5 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>

              {isAuthenticated ? (
                <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
                  <Link to="/profile" className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-[#b8380e]">
                    <div className="w-8 h-8 rounded-full bg-amber-100 text-[#b8380e] flex items-center justify-center font-bold text-xs border border-amber-200">
                      {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <span className="max-w-[100px] truncate">{currentUser?.name?.split(' ')[0]}</span>
                  </Link>
                  <button onClick={logout} className="text-slate-400 hover:text-slate-600 p-1.5 rounded-md hover:bg-slate-100">
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link to="/login" className="text-sm font-medium text-slate-700 hover:text-[#b8380e] px-3 py-2 rounded-lg hover:bg-slate-50">
                    Sign In
                  </Link>
                  <Link to="/register" className="text-sm font-medium text-[#b8380e] border border-[#b8380e] px-3.5 py-1.5 rounded-lg hover:bg-amber-50">
                    Register
                  </Link>
                </div>
              )}
            </div>

            <div className="flex md:hidden items-center gap-3">
              <Link to="/cart" className="relative bg-[#b8380e] text-white p-2 rounded-lg">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-white text-[#b8380e] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border border-[#b8380e]">
                    {cartCount}
                  </span>
                )}
              </Link>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-600 p-2 rounded-lg hover:bg-slate-100">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-auto py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-400 space-y-2">
          <p className="font-bold text-slate-200 text-sm">NoolNest Online Book Store</p>
          <p>© {new Date().getFullYear()} NoolNest Store. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
