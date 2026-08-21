import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { orderApi } from '../../services/orderApi.js';
import { OrderStatusBadge } from '../../components/orders/OrderStatusBadge.jsx';
import { ArrowLeft, RefreshCw, MapPin, Phone, CreditCard, Calendar } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters.js';

export const OrderDetailsPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      setLoading(true);
      try {
        const res = await orderApi.getOrderById(id);
        if (res.success && res.data) {
          setOrder(res.data);
        }
      } catch (err) {
        setError(err.message || 'Order not found.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="py-24 text-center">
        <RefreshCw className="w-8 h-8 text-[#b8380e] animate-spin mx-auto mb-3" />
        <p className="text-sm font-semibold text-slate-500">Loading order receipt...</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="max-w-md mx-auto py-20 text-center space-y-4">
        <p className="text-sm font-bold text-slate-800">{error || 'Order not found.'}</p>
        <Link
          to="/orders"
          className="inline-flex items-center gap-2 bg-[#b8380e] text-white text-xs font-bold px-4 py-2 rounded-xl"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Orders List</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link
        to="/orders"
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#b8380e] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Orders</span>
      </Link>

      <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-mono text-slate-400 block">RECEIPT #{order.id}</span>
            <h1 className="text-2xl font-extrabold text-slate-900">Order Summary</h1>
          </div>
          <OrderStatusBadge status={order.order_status} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-600">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#b8380e]" />
              <span>Delivery Details</span>
            </h3>
            <p className="font-semibold text-slate-800">{order.customer_name}</p>
            <p>{order.address}, {order.city} - {order.pincode}</p>
            <p className="flex items-center gap-1 text-slate-500 pt-1">
              <Phone className="w-3.5 h-3.5" />
              <span>{order.phone}</span>
            </p>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-[#b8380e]" />
              <span>Payment & Timing</span>
            </h3>
            <p>
              Method: <strong className="text-slate-900 uppercase">{order.payment_method}</strong>
            </p>
            <p className="flex items-center gap-1 text-slate-500">
              <Calendar className="w-3.5 h-3.5" />
              <span>Placed on {new Date(order.created_at).toLocaleString()}</span>
            </p>
          </div>
        </div>

        {/* Items */}
        <div className="space-y-3 pt-2">
          <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">
            Items Purchased
          </h3>
          <div className="divide-y divide-slate-100">
            {order.order_items?.map((it) => (
              <div key={it.id} className="py-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <img
                    src={it.book_image || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600'}
                    alt={it.book_title}
                    className="w-10 h-12 object-contain bg-slate-50 rounded border p-0.5"
                  />
                  <div>
                    <p className="font-bold text-slate-900">{it.book_title}</p>
                    <p className="text-slate-400">Qty: {it.quantity} × {formatCurrency(it.unit_price || it.price)}</p>
                  </div>
                </div>
                <span className="font-bold text-slate-900">{formatCurrency(it.total_price || (it.quantity * (it.unit_price || it.price)))}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-sm font-extrabold text-slate-900">
          <span>Subtotal</span>
          <span className="text-lg text-slate-900">{formatCurrency(order.total_amount)}</span>
        </div>

        <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-sm font-extrabold text-slate-900">
          <span>Total</span>
          <span className="text-2xl text-[#b8380e]">{formatCurrency(order.total_amount)}</span>
        </div>
      </div>
    </div>
  );
};
