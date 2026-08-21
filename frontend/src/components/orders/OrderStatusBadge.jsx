import React from 'react';
import { Clock, RefreshCw, CheckCircle2, PackageCheck, XCircle } from 'lucide-react';

export const OrderStatusBadge = ({ status }) => {
  const getBadgeConfig = (st) => {
    switch (st) {
      case 'Pending':
        return {
          bg: 'bg-amber-50 text-amber-800 border-amber-200',
          icon: Clock,
          label: 'Pending',
        };
      case 'Processing':
        return {
          bg: 'bg-indigo-50 text-indigo-800 border-indigo-200',
          icon: RefreshCw,
          label: 'Processing',
        };
      case 'Confirmed':
        return {
          bg: 'bg-sky-50 text-sky-800 border-sky-200',
          icon: CheckCircle2,
          label: 'Confirmed',
        };
      case 'Delivered':
        return {
          bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
          icon: PackageCheck,
          label: 'Delivered',
        };
      case 'Cancelled':
        return {
          bg: 'bg-rose-50 text-rose-800 border-rose-200',
          icon: XCircle,
          label: 'Cancelled',
        };
      default:
        return {
          bg: 'bg-slate-100 text-slate-700 border-slate-200',
          icon: Clock,
          label: st || 'Pending',
        };
    }
  };

  const config = getBadgeConfig(status);
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${config.bg}`}
    >
      <Icon className="w-3.5 h-3.5" />
      <span>{config.label}</span>
    </span>
  );
};
