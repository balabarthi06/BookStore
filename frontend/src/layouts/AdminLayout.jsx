import React from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, ShoppingBag, PlusCircle, LogOut, ArrowLeft, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export const AdminLayout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-[#212529] text-slate-200 flex flex-col flex-shrink-0 min-h-screen border-r border-slate-800">
        <div className="p-6 border-b border-slate-800/80 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#b8380e] text-white flex items-center justify-center font-bold text-lg shadow-sm">
            AC
          </div>
          <div>
            <h1 className="font-bold text-white text-base leading-tight">Admin Central</h1>
            <p className="text-xs text-slate-400">Management Portal</p>
          </div>
        </div>

        <div className="p-4">
          <Link
            to="/admin/books/add"
            className="w-full flex items-center justify-center gap-2 bg-[#b8380e] hover:bg-[#9c2f0b] text-white text-sm font-semibold py-2.5 px-4 rounded-lg shadow-sm transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add New Book</span>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-2 space-y-1 text-sm font-medium">
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition-colors ${
                isActive ? 'bg-[#b8380e] text-white font-semibold' : 'text-slate-300 hover:bg-slate-800'
              }`
            }
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/admin/books"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition-colors ${
                isActive ? 'bg-[#b8380e] text-white font-semibold' : 'text-slate-300 hover:bg-slate-800'
              }`
            }
          >
            <BookOpen className="w-4 h-4" />
            <span>Books Management</span>
          </NavLink>

          <NavLink
            to="/admin/orders"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition-colors ${
                isActive ? 'bg-[#b8380e] text-white font-semibold' : 'text-slate-300 hover:bg-slate-800'
              }`
            }
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Customer Orders</span>
          </NavLink>

          <NavLink
            to="/admin/users"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition-colors ${
                isActive ? 'bg-[#b8380e] text-white font-semibold' : 'text-slate-300 hover:bg-slate-800'
              }`
            }
          >
            <Users className="w-4 h-4" />
            <span>User Accounts</span>
          </NavLink>
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-2">
          <Link
            to="/books"
            className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white px-3 py-2 rounded-lg hover:bg-slate-800"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Store Front</span>
          </Link>
          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="w-full flex items-center gap-2 text-xs font-medium text-rose-400 hover:text-rose-300 px-3 py-2 rounded-lg hover:bg-rose-950/40"
          >
            <LogOut className="w-4 h-4" />
            <span>Log Out Admin</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 bg-slate-50 min-h-screen p-4 md:p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};
