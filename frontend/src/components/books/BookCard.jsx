import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';
import { formatCurrency } from '../../utils/formatters.js';

export const BookCard = ({ book }) => {
  const { addToCart } = useCart();

  const getStockBadge = (stock) => {
    if (stock <= 0) {
      return (
        <span className="bg-rose-100 text-rose-800 text-[11px] font-semibold px-2 py-0.5 rounded-full">
          Out of Stock
        </span>
      );
    }
    if (stock <= 5) {
      return (
        <span className="bg-amber-100 text-amber-800 text-[11px] font-semibold px-2 py-0.5 rounded-full">
          Only {stock} left
        </span>
      );
    }
    return (
      <span className="bg-emerald-100 text-emerald-800 text-[11px] font-semibold px-2 py-0.5 rounded-full">
        In Stock
      </span>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden group">
      <div className="relative aspect-3/4 bg-slate-100 overflow-hidden flex items-center justify-center p-4">
        <img
          src={book.image_url || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600'}
          alt={book.title}
          className="h-full w-auto max-w-full object-contain shadow-md rounded-md group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute top-3 right-3">{getStockBadge(book.stock)}</div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-semibold text-amber-900 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-100">
              {book.categories?.name || 'General'}
            </span>
            <div className="flex items-center gap-1 text-amber-500 font-semibold">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{book.rating ? Number(book.rating).toFixed(1) : '4.5'}</span>
            </div>
          </div>

          <Link to={`/books/${book.id}`} className="block group-hover:text-[#b8380e] transition-colors">
            <h3 className="font-bold text-slate-900 text-base line-clamp-1 leading-snug">
              {book.title}
            </h3>
          </Link>
          <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">by {book.author}</p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-xs text-slate-400 block uppercase font-medium tracking-wider">Price</span>
            <span className="text-lg font-extrabold text-slate-900">{formatCurrency(book.price)}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              to={`/books/${book.id}`}
              className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
              title="View Details"
            >
              <Eye className="w-4 h-4" />
            </Link>

            <button
              onClick={() => addToCart(book.id, 1)}
              disabled={book.stock <= 0}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                book.stock > 0
                  ? 'bg-[#b8380e] hover:bg-[#9c2f0b] text-white shadow-xs'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>{book.stock > 0 ? 'Add' : 'Sold Out'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
