import React from 'react';
import { formatCurrency } from '../../utils/formatters.js';

export const OrderSummary = ({
  cart,
  onCheckout,
  checkoutText = 'Proceed to Checkout',
  isCheckoutPage = false,
}) => {
  const { subtotal = 0, total = subtotal } = cart || {};

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6">
      <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-100 pb-4">
        Order Summary
      </h2>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-slate-600">
          <span>{isCheckoutPage ? 'Items Total' : 'Subtotal'}</span>
          <span className="font-semibold text-slate-900">{formatCurrency(subtotal)}</span>
        </div>

        <div className="pt-3 border-t border-slate-100 flex justify-between items-center text-lg font-extrabold text-slate-900">
          <span>Total</span>
          <span className="text-[#b8380e] text-2xl">{formatCurrency(total || subtotal)}</span>
        </div>
      </div>

      {!isCheckoutPage && onCheckout && (
        <button
          onClick={onCheckout}
          disabled={!cart?.items || cart.items.length === 0}
          className="w-full bg-[#b8380e] hover:bg-[#9c2f0b] text-white font-bold py-3.5 px-6 rounded-2xl shadow-xs transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-center"
        >
          {checkoutText}
        </button>
      )}
    </div>
  );
};
