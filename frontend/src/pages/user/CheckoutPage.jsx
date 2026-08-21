import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import { orderApi } from '../../services/orderApi.js';
import { OrderSummary } from '../../components/cart/OrderSummary.jsx';
import { ArrowLeft, CheckCircle2, ShieldCheck, CreditCard, Truck } from 'lucide-react';

export const CheckoutPage = () => {
  const { cart, clearCart, showToast } = useCart();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (cart.items.length === 0) {
    return (
      <div className="max-w-md mx-auto py-20 text-center space-y-4 px-4">
        <p className="text-sm font-bold text-slate-800">Your cart is empty.</p>
        <Link
          to="/books"
          className="inline-flex items-center gap-2 bg-[#b8380e] text-white text-xs font-bold px-4 py-2 rounded-xl"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Books Catalog</span>
        </Link>
      </div>
    );
  }

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setError('');

    if (phone.length !== 10) {
      setError('Please enter a valid 10-digit mobile phone number.');
      return;
    }

    if (pincode.length !== 6) {
      setError('Please enter a valid 6-digit postal pincode.');
      return;
    }

    setLoading(true);

    try {
      const orderPayload = {
        customer_name: customerName,
        phone,
        address,
        city,
        pincode,
        payment_method: paymentMethod,
      };

      const res = await orderApi.createOrder(orderPayload);
      if (res.success && res.data) {
        await clearCart();
        navigate('/order-success', { state: { order: res.data } });
      }
    } catch (err) {
      setError(err.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link
        to="/cart"
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#b8380e] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Cart</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form onSubmit={handleSubmitOrder} className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h1 className="text-2xl font-extrabold text-slate-900">Shipping Information</h1>
              <p className="text-xs text-slate-500 mt-1">
                Enter your delivery address and contact details
              </p>
            </div>

            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3.5 rounded-xl text-xs font-semibold">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#b8380e]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Mobile Phone Number (10 Digits) *
                </label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder="9876543210"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#b8380e]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Street Address *
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Apartment, suite, or street address"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#b8380e]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="New York"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#b8380e]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Pincode (6 Digits) *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                    placeholder="100001"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#b8380e]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
            <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-100 pb-3">
              Payment Method
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <label
                className={`p-4 rounded-2xl border-2 cursor-pointer flex flex-col items-center justify-center gap-2 transition-all ${
                  paymentMethod === 'COD'
                    ? 'border-[#b8380e] bg-amber-50/50 text-[#b8380e]'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="COD"
                  checked={paymentMethod === 'COD'}
                  onChange={() => setPaymentMethod('COD')}
                  className="sr-only"
                />
                <Truck className="w-6 h-6" />
                <span className="text-xs font-bold">Cash on Delivery</span>
              </label>

              <label
                className={`p-4 rounded-2xl border-2 cursor-pointer flex flex-col items-center justify-center gap-2 transition-all ${
                  paymentMethod === 'MOCK_PAYMENT'
                    ? 'border-[#b8380e] bg-amber-50/50 text-[#b8380e]'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="MOCK_PAYMENT"
                  checked={paymentMethod === 'MOCK_PAYMENT'}
                  onChange={() => setPaymentMethod('MOCK_PAYMENT')}
                  className="sr-only"
                />
                <CreditCard className="w-6 h-6" />
                <span className="text-xs font-bold">Mock Payment</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#b8380e] hover:bg-[#9c2f0b] text-white font-extrabold py-4 rounded-2xl shadow-xs transition-colors disabled:opacity-50 text-base mt-4"
            >
              {loading ? 'Processing Order...' : 'Confirm & Place Order'}
            </button>
          </div>
        </form>

        <div className="lg:col-span-5 sticky top-24">
          <OrderSummary cart={cart} isCheckoutPage={true} />
        </div>
      </div>
    </div>
  );
};
