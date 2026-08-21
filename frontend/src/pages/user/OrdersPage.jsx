import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderApi } from '../../services/orderApi.js';
import { OrderStatusBadge } from '../../components/orders/OrderStatusBadge.jsx';
import { RefreshCw, Package, ArrowRight, XCircle } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';
import { formatCurrency } from '../../utils/formatters.js';

export const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useCart();

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await orderApi.getUserOrders();
      if (res.success && res.data) {
        const fetchedOrders = res.data;

        setOrders(fetchedOrders);
      }
    } catch (err) {
      console.error('Failed to load orders:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    try {
      const res = await orderApi.cancelOrder(orderId);
      if (res.success) {
        showToast('Order cancelled successfully.');
        await fetchOrders();
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          My Order History
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Track fulfillment status and view receipts for your book purchases
        </p>
      </div>

      {loading ? (
        <div className="py-20 text-center">
          <RefreshCw className="w-8 h-8 text-[#b8380e] animate-spin mx-auto mb-3" />
          <p className="text-sm font-semibold text-slate-500">Loading your order history...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="py-20 text-center bg-white rounded-3xl border border-slate-200/80 space-y-4">
          <Package className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-lg font-bold text-slate-800">No Orders Placed Yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            You haven't placed any book orders yet. Browse our catalog to find great books!
          </p>
          <Link
            to="/books"
            className="inline-flex items-center gap-2 bg-[#b8380e] text-white text-xs font-bold px-5 py-2.5 rounded-xl"
          >
            <span>Explore Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((ord) => (
            <div
              key={ord.id}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <span className="text-xs text-slate-400 font-mono block">ORDER #{ord.id}</span>
                  <span className="text-xs text-slate-500 font-medium">
                    Placed on {new Date(ord.created_at).toLocaleDateString()}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <OrderStatusBadge status={ord.order_status} />
                  
                  {['Pending', 'Processing'].includes(ord.order_status) && (
                    <button
                      onClick={() => handleCancelOrder(ord.id)}
                      className="text-xs font-bold text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-2.5 py-1 rounded-lg border border-rose-100 flex items-center gap-1 transition-colors"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Cancel</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {ord.order_items?.map((it) => (
                  <div key={it.id} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-200/80 shadow-xs hover:shadow-sm transition-all">
                    <img
                      src={it.book_image || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600'}
                      alt={it.book_title}
                      className="w-10 h-12 object-contain rounded bg-slate-50"
                    />
                    <div>
                      <p className="font-bold text-slate-900 text-xs line-clamp-1 max-w-[180px]">{it.book_title}</p>
                      <p className="text-[11px] text-slate-400">Qty: {it.quantity} × {formatCurrency(it.unit_price || it.price)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <Link
                  to={`/orders/${ord.id}`}
                  className="text-xs font-bold text-[#b8380e] hover:underline flex items-center gap-1"
                >
                  <span>View Full Order Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <div className="text-right">
                  <span className="text-xs text-slate-400 font-semibold block">Total</span>
                  <span className="text-lg font-black text-slate-900">{formatCurrency(ord.total_amount)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
