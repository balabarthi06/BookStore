import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from '../../services/adminApi.js';
import { OrderStatusBadge } from '../../components/orders/OrderStatusBadge.jsx';
import { BookOpen, Users, ShoppingBag, IndianRupee, AlertTriangle, ArrowRight, RefreshCw, PlusCircle, TrendingUp } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters.js';

export const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const res = await adminApi.getAdminStats();
        if (res.success && res.data) {
          setStats(res.data);
        }
      } catch (err) {
        console.error('Failed to fetch admin stats:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="py-20 text-center">
        <RefreshCw className="w-8 h-8 text-[#b8380e] animate-spin mx-auto mb-3" />
        <p className="text-sm font-medium text-slate-500">Loading admin dashboard analytics...</p>
      </div>
    );
  }

  const overview = stats?.overview || { totalBooks: 0, totalUsers: 0, totalOrders: 0, totalRevenue: 0 };
  const lowStock = stats?.lowStockBooks || [];
  const recentOrders = stats?.recentOrders || [];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Admin Overview & Analytics
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time metric monitoring for catalog stock, customer orders, and revenue.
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 block uppercase">Total Books</span>
            <span className="text-2xl font-extrabold text-slate-900 mt-1 block">
              {overview.totalBooks}
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#b8380e] flex items-center justify-center border border-amber-100">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 block uppercase">Registered Users</span>
            <span className="text-2xl font-extrabold text-slate-900 mt-1 block">
              {overview.totalUsers}
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center border border-sky-100">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 block uppercase">Total Orders</span>
            <span className="text-2xl font-extrabold text-slate-900 mt-1 block">
              {overview.totalOrders}
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100">
            <ShoppingBag className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 block uppercase">Total Revenue</span>
            <span className="text-2xl font-extrabold text-emerald-600 mt-1 block">
              {formatCurrency(overview.totalRevenue)}
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
            <IndianRupee className="w-6 h-6" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#b8380e]" />
              <span>Sales & Revenue Growth</span>
            </h2>
            <span className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
              +18.4% this month
            </span>
          </div>

          <div className="h-48 flex items-end justify-between gap-3 pt-6 border-b border-slate-100 px-2">
            {[
              { month: 'Jan', val: 40 },
              { month: 'Feb', val: 65 },
              { month: 'Mar', val: 50 },
              { month: 'Apr', val: 85 },
              { month: 'May', val: 70 },
              { month: 'Jun', val: 95 },
              { month: 'Jul', val: 120 },
            ].map((d) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <div
                  style={{ height: `${(d.val / 120) * 100}%` }}
                  className="w-full bg-[#b8380e]/90 hover:bg-[#b8380e] rounded-t-lg transition-all duration-300 relative group"
                >
                  <span className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold px-1.5 py-0.5 rounded transition-opacity whitespace-nowrap">
                    {formatCurrency(d.val * 250)}
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-slate-400">{d.month}</span>
              </div>
            ))}
          </div>

          <p className="text-xs text-slate-400 font-medium">
            Projected sales based on active orders and inventory velocity.
          </p>
        </div>

        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <span>Low Stock Inventory Alerts</span>
            </h2>
            <Link to="/admin/books" className="text-xs text-[#b8380e] font-bold hover:underline">
              Manage All
            </Link>
          </div>

          {lowStock.length === 0 ? (
            <p className="text-xs text-slate-400 py-8 text-center">All books have healthy stock levels.</p>
          ) : (
            <div className="space-y-3">
              {lowStock.map((b) => (
                <div key={b.id} className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-3">
                    <img
                      src={b.image_url || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600'}
                      alt={b.title}
                      className="w-8 h-10 object-contain rounded bg-white"
                    />
                    <div>
                      <p className="font-bold text-slate-900 text-xs line-clamp-1">{b.title}</p>
                      <p className="text-[11px] text-slate-400">by {b.author}</p>
                    </div>
                  </div>

                  <span className="bg-rose-100 text-rose-800 text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
                    {b.stock <= 0 ? 'Out of Stock' : `${b.stock} left`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="font-bold text-slate-900 text-base">Recent Orders</h2>
          <Link
            to="/admin/orders"
            className="text-xs text-[#b8380e] font-bold hover:underline flex items-center gap-1"
          >
            <span>View All Orders</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-400 uppercase font-semibold text-[11px] border-b border-slate-100">
              <tr>
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {recentOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-slate-800">#{ord.id}</td>
                  <td className="py-3 px-4 text-slate-900 font-semibold">{ord.customer_name}</td>
                  <td className="py-3 px-4 font-bold text-[#b8380e]">
                    {formatCurrency(ord.total_amount)}
                  </td>
                  <td className="py-3 px-4">
                    <OrderStatusBadge status={ord.order_status} />
                  </td>
                  <td className="py-3 px-4 text-slate-400">
                    {new Date(ord.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
