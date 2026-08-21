import React from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { User, Mail, Shield, Calendar, LogOut } from 'lucide-react';

export const ProfilePage = () => {
  const { currentUser, logout } = useAuth();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          My Account Profile
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Manage your account credentials and personal preferences
        </p>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
          <div className="w-16 h-16 rounded-2xl bg-amber-100 text-[#b8380e] flex items-center justify-center font-black text-2xl border border-amber-200 shadow-xs">
            {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">{currentUser?.name}</h2>
            <p className="text-xs text-slate-500">{currentUser?.email}</p>
            <span className="inline-block mt-2 bg-amber-50 text-amber-900 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-amber-200">
              {currentUser?.role} Account
            </span>
          </div>
        </div>

        <div className="space-y-4 text-xs font-medium text-slate-600">
          <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <User className="w-4 h-4 text-[#b8380e]" />
            <div>
              <span className="text-slate-400 block uppercase font-bold text-[10px]">Full Name</span>
              <span className="font-bold text-slate-900 text-sm">{currentUser?.name}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <Mail className="w-4 h-4 text-[#b8380e]" />
            <div>
              <span className="text-slate-400 block uppercase font-bold text-[10px]">Email Address</span>
              <span className="font-bold text-slate-900 text-sm">{currentUser?.email}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <Shield className="w-4 h-4 text-[#b8380e]" />
            <div>
              <span className="text-slate-400 block uppercase font-bold text-[10px]">Account Role</span>
              <span className="font-bold text-slate-900 text-sm">{currentUser?.role}</span>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={logout}
            className="flex items-center gap-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold px-5 py-2.5 rounded-xl border border-rose-200 text-xs transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
};
