import React from 'react';
import { Trash2, Plus, Minus } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters.js';

export const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const book = item.book || {};
  const stock = book.stock || 99;

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 transition-all">
      <div className="flex items-start gap-4">
        <div className="w-20 h-28 bg-slate-100 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center p-2 border border-slate-200/60">
          <img
            src={book.image_url || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600'}
            alt={book.title || 'Book cover'}
            className="h-full w-auto object-contain rounded-md shadow-xs"
          />
        </div>

        <div className="space-y-1">
          <h3 className="font-bold text-slate-900 text-lg leading-snug">
            {book.title || 'Book Title'}
          </h3>
          <p className="text-sm text-slate-500">{book.author || 'Author'}</p>
          <span className="inline-block bg-slate-100 text-slate-600 text-xs font-semibold px-2.5 py-0.5 rounded-md">
            Paperback Edition
          </span>
          <div className="pt-2">
            <span className="font-extrabold text-[#b8380e] text-xl">
              {formatCurrency(book.price)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between w-full sm:w-auto sm:justify-end gap-6 pt-3 sm:pt-0 border-t sm:border-0 border-slate-100">
        <div className="flex items-center bg-slate-100/80 border border-slate-200 rounded-full px-3 py-1">
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            className="text-slate-600 hover:text-slate-900 p-1 disabled:opacity-30"
            title="Decrease quantity"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          
          <span className="w-8 text-center text-sm font-bold text-slate-800">
            {item.quantity}
          </span>

          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            disabled={item.quantity >= stock}
            className="text-slate-600 hover:text-slate-900 p-1 disabled:opacity-30"
            title="Increase quantity"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          onClick={() => onRemove(item.id)}
          className="text-slate-400 hover:text-rose-600 p-2 rounded-lg hover:bg-rose-50"
          title="Remove item"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
