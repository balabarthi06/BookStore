import React, { useState, useEffect } from 'react';
import { adminApi } from '../../services/adminApi.js';
import { OrderStatusBadge } from '../../components/orders/OrderStatusBadge.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { RefreshCw, MapPin, ChevronDown, Check } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters.js';

export const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const { showToast } = useCart();

  const STATUS_TRANSITIONS = {
    Pending: ['Processing', 'Cancelled'],
    Processing: ['Confirmed', 'Cancelled'],
    Confirmed: ['Delivered', 'Cancelled'],
    Delivered: [],
    Cancelled: [],
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await adminApi.getAllOrders();
      if (res.success && res.data) {
        setOrders(res.data);
      }
    } catch (err) {
      console.error('Failed to load admin orders:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      const res = await adminApi.updateOrderStatus(orderId, newStatus);
      if (res.success) {
        if (newStatus === 'Cancelled') {
          showToast('Order cancelled successfully.');
        } else {
          showToast(`Order status updated to ${newStatus}.`);
        }
        await fetchOrders();
      }
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Customer Orders Management
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Review placed orders, verify delivery addresses, and update fulfillment statuses.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-20 text-center">
            <RefreshCw className="w-8 h-8 text-[#b8380e] animate-spin mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-500">Loading order records...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-xs">
            No customer orders present in system.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {orders.map((ord) => (
              <div key={ord.id} className="p-6 space-y-4 hover:bg-slate-50/40 transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-3">
                  <div>
                    <span className="text-xs text-slate-400 font-mono block">ORDER #{ord.id}</span>
                    <span className="text-xs text-slate-500 font-medium">
                      Placed by <strong className="text-slate-800">{ord.customer_name}</strong> on {new Date(ord.created_at).toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <OrderStatusBadge status={ord.order_status} />

                    {(STATUS_TRANSITIONS[ord.order_status] || []).length > 0 && (
                      <div className="relative">
                        <select
                          disabled={updatingId === ord.id}
                          value=""
                          onChange={(e) => {
                            if (e.target.value) {
                              handleStatusChange(ord.id, e.target.value);
                            }
                          }}
                          className="bg-slate-100 text-slate-800 font-bold text-xs px-3 py-1.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#b8380e] cursor-pointer"
                        >
                          <option value="" disabled>Update Status...</option>
                          {(STATUS_TRANSITIONS[ord.order_status] || []).map((st) => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs text-slate-600">
                  <div className="md:col-span-8 bg-slate-50/80 p-3.5 rounded-xl border border-slate-100 space-y-2">
                    <span className="font-bold text-slate-900 block text-[11px] uppercase tracking-wider">
                      Ordered Items
                    </span>
                    <div className="space-y-1.5">
                      {ord.order_items?.map((it) => (
                        <div key={it.id} className="flex items-center justify-between">
                          <span className="font-medium text-slate-800">{it.book_title} (x{it.quantity})</span>
                          <span className="font-bold text-slate-900">{formatCurrency(it.total_price || (it.quantity * (it.unit_price || it.price)))}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-4 bg-slate-50/80 p-3.5 rounded-xl border border-slate-100 space-y-1 text-[11px]">
                    <span className="font-bold text-slate-900 block uppercase tracking-wider flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#b8380e]" />
                      <span>Shipping Address</span>
                    </span>
                    <p className="font-semibold text-slate-800">{ord.address}, {ord.city} - {ord.pincode}</p>
                    <p className="text-slate-500">Phone: {ord.phone}</p>
                    <div className="pt-2 border-t border-slate-200/60 flex justify-between font-extrabold text-xs text-slate-900">
                      <span>Total Amount:</span>
                      <span className="text-[#b8380e]">{formatCurrency(ord.total_amount)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
