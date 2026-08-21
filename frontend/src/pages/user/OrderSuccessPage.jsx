import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle2, Package, ArrowRight, Home } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters.js';

export const OrderSuccessPage = () => {
  const location = useLocation();
  const order = location.state?.order;

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-6">
      <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200 shadow-xs">
        <CheckCircle2 className="w-10 h-10" />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
          Order Confirmed
        </span>
        <h1 className="text-3xl font-black text-slate-900">Thank You for Your Order!</h1>
        <p className="text-sm text-slate-500">
          We have received your request and our fulfillment team is preparing your books.
        </p>
      </div>

      {order && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs text-left space-y-3 font-mono text-xs">
          <div className="flex justify-between border-b border-slate-100 pb-2">
            <span className="text-slate-400 font-sans">Order ID:</span>
            <span className="font-bold text-slate-900">#{order.id}</span>
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-2">
            <span className="text-slate-400 font-sans">Customer Name:</span>
            <span className="font-semibold text-slate-800">{order.customer_name}</span>
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-2">
            <span className="text-slate-400 font-sans">Total Amount:</span>
            <span className="font-extrabold text-[#b8380e]">{formatCurrency(order.total_amount)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400 font-sans">Status:</span>
            <span className="font-bold text-emerald-600">{order.order_status}</span>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
        <Link
          to="/orders"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#b8380e] hover:bg-[#9c2f0b] text-white font-bold px-6 py-3 rounded-2xl shadow-xs transition-colors text-xs"
        >
          <Package className="w-4 h-4" />
          <span>View My Orders</span>
        </Link>
        <Link
          to="/books"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-6 py-3 rounded-2xl transition-colors text-xs"
        >
          <Home className="w-4 h-4" />
          <span>Back to Catalog</span>
        </Link>
      </div>
    </div>
  );
};
