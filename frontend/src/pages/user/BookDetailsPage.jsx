import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { bookApi } from '../../services/bookApi.js';
import { useCart } from '../../context/CartContext.jsx';
import { formatCurrency } from '../../utils/formatters.js';
import { Star, ShoppingCart, ArrowLeft, RefreshCw, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';

export const BookDetailsPage = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchBook = async () => {
      setLoading(true);
      try {
        const res = await bookApi.getBookById(id);
        if (res.success && res.data) {
          setBook(res.data);
        }
      } catch (err) {
        setError(err.message || 'Book not found.');
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  if (loading) {
    return (
      <div className="py-24 text-center">
        <RefreshCw className="w-8 h-8 text-[#b8380e] animate-spin mx-auto mb-3" />
        <p className="text-sm font-semibold text-slate-500">Loading book details...</p>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="max-w-md mx-auto py-20 text-center space-y-4">
        <p className="text-base font-bold text-slate-800">{error || 'Book not found.'}</p>
        <Link
          to="/books"
          className="inline-flex items-center gap-2 bg-[#b8380e] text-white text-xs font-bold px-4 py-2 rounded-xl"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Catalog</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link
        to="/books"
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#b8380e] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Catalog</span>
      </Link>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Cover */}
        <div className="md:col-span-5 bg-slate-100 rounded-2xl p-6 flex items-center justify-center border border-slate-200/60">
          <img
            src={book.image_url || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600'}
            alt={book.title}
            className="w-auto max-h-96 object-contain shadow-xl rounded-lg"
          />
        </div>

        {/* Info */}
        <div className="md:col-span-7 space-y-6">
          <div className="space-y-2">
            <span className="bg-amber-50 text-amber-900 text-xs font-bold px-3 py-1 rounded-full border border-amber-200">
              {book.categories?.name || 'General Collection'}
            </span>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              {book.title}
            </h1>

            <p className="text-sm font-semibold text-slate-500">
              by <span className="text-slate-800 font-bold">{book.author}</span>
            </p>

            <div className="flex items-center gap-2 text-amber-500 pt-1">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(book.rating || 4.5)
                        ? 'fill-current'
                        : 'text-slate-200 fill-slate-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-700">
                {book.rating ? Number(book.rating).toFixed(1) : '4.5'} Rating
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100">
            <span className="text-3xl font-black text-[#b8380e]">
              {formatCurrency(book.price)}
            </span>
            <span className="text-xs text-slate-400 block mt-1 font-medium">
              Inclusive of all taxes • No extra delivery fee
            </span>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            {book.description ||
              'A compelling, high-quality volume written with analytical depth and craftsmanship. Essential reading for avid collectors and literature enthusiasts.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-slate-100">
            <div className="flex items-center bg-slate-100 border border-slate-200 rounded-2xl px-3 py-1.5 w-full sm:w-auto justify-center">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-2 py-1 text-slate-600 font-bold hover:text-slate-900"
              >
                -
              </button>
              <span className="w-10 text-center font-bold text-sm text-slate-800">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(book.stock || 99, quantity + 1))}
                className="px-2 py-1 text-slate-600 font-bold hover:text-slate-900"
              >
                +
              </button>
            </div>

            <button
              onClick={() => addToCart(book.id, quantity)}
              disabled={book.stock <= 0}
              className="w-full sm:flex-1 bg-[#b8380e] hover:bg-[#9c2f0b] text-white font-bold py-3.5 px-6 rounded-2xl shadow-xs transition-colors flex items-center justify-center gap-2 text-sm disabled:opacity-50"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>{book.stock > 0 ? `Add ${quantity} to Cart` : 'Out of Stock'}</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 text-xs font-semibold text-slate-500 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Verified Quality</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-sky-600 flex-shrink-0" />
              <span>Express Shipping</span>
            </div>
            <div className="flex items-center gap-2">
              <RefreshCcw className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span>30-Day Returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
