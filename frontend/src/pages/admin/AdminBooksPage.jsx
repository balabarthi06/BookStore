import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { bookApi } from '../../services/bookApi.js';
import { categoryApi } from '../../services/categoryApi.js';
import { useCart } from '../../context/CartContext.jsx';
import { PlusCircle, Edit, Trash2, Search, RefreshCw, AlertCircle } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters.js';

export const AdminBooksPage = () => {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const { showToast } = useCart();

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const res = await bookApi.getBooks({ search, category, limit: 100 });
      if (res.success && res.data) {
        setBooks(res.data.books);
      }
    } catch (err) {
      console.error('Failed to load books:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    categoryApi.getCategories().then((res) => {
      if (res.success) setCategories(res.data);
    });
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [search, category]);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return;
    try {
      const res = await bookApi.deleteBook(id);
      if (res.success) {
        showToast(`Book "${title}" deleted successfully.`);
        await fetchBooks();
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Books Inventory Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Add, update pricing, restock inventory, or remove books.
          </p>
        </div>

        <Link
          to="/admin/books/add"
          className="inline-flex items-center gap-2 bg-[#b8380e] hover:bg-[#9c2f0b] text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-xs transition-colors"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Book</span>
        </Link>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by title or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:bg-white focus:border-[#b8380e]"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full sm:w-48 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#b8380e]"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-20 text-center">
            <RefreshCw className="w-8 h-8 text-[#b8380e] animate-spin mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-500">Loading books list...</p>
          </div>
        ) : books.length === 0 ? (
          <div className="py-16 text-center space-y-2">
            <AlertCircle className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-sm font-bold text-slate-700">No books found matching search criteria</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-400 uppercase font-semibold text-[11px] border-b border-slate-200/80">
                <tr>
                  <th className="py-3.5 px-4">Cover</th>
                  <th className="py-3.5 px-4">Title & Author</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Stock</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {books.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4">
                      <img
                        src={b.image_url || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600'}
                        alt={b.title}
                        className="w-10 h-12 object-contain bg-slate-100 rounded border p-0.5"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-bold text-slate-900 block text-sm">{b.title}</span>
                      <span className="text-slate-400">by {b.author}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="bg-amber-50 text-amber-900 px-2 py-1 rounded-md text-[11px] font-semibold border border-amber-100">
                        {b.categories?.name || 'General'}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-extrabold text-[#b8380e]">
                      {formatCurrency(b.price)}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          b.stock <= 0
                            ? 'bg-rose-100 text-rose-800'
                            : b.stock <= 5
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {b.stock <= 0 ? 'Out of Stock' : `${b.stock} in stock`}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/admin/books/edit/${b.id}`}
                          className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                          title="Edit Book"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(b.id, b.title)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Delete Book"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
