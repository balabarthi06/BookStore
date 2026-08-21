import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { CartProvider } from './context/CartContext.jsx';

import { UserLayout } from './layouts/UserLayout.jsx';
import { AdminLayout } from './layouts/AdminLayout.jsx';

import { ProtectedRoute } from './routes/ProtectedRoute.jsx';
import { AdminRoute } from './routes/AdminRoute.jsx';

// Pages
import { LoginPage } from './pages/auth/LoginPage.jsx';
import { RegisterPage } from './pages/auth/RegisterPage.jsx';

import { BooksPage } from './pages/user/BooksPage.jsx';
import { BookDetailsPage } from './pages/user/BookDetailsPage.jsx';
import { CartPage } from './pages/user/CartPage.jsx';
import { CheckoutPage } from './pages/user/CheckoutPage.jsx';
import { OrderSuccessPage } from './pages/user/OrderSuccessPage.jsx';
import { OrdersPage } from './pages/user/OrdersPage.jsx';
import { OrderDetailsPage } from './pages/user/OrderDetailsPage.jsx';
import { ProfilePage } from './pages/user/ProfilePage.jsx';

import { AdminDashboardPage } from './pages/admin/AdminDashboardPage.jsx';
import { AdminBooksPage } from './pages/admin/AdminBooksPage.jsx';
import { AdminBookFormPage } from './pages/admin/AdminBookFormPage.jsx';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage.jsx';
import { AdminUsersPage } from './pages/admin/AdminUsersPage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            {/* Auth routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Public/User layout routes */}
            <Route element={<UserLayout />}>
              <Route path="/" element={<Navigate to="/books" replace />} />
              <Route path="/books" element={<BooksPage />} />
              <Route path="/employee/dashboard" element={<BooksPage />} />
              <Route path="/books/:id" element={<BookDetailsPage />} />
              <Route path="/cart" element={<CartPage />} />

              {/* Protected user routes */}
              <Route element={<ProtectedRoute />}>
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/order-success" element={<OrderSuccessPage />} />
                <Route path="/orders" element={<OrdersPage />} />
                <Route path="/orders/:id" element={<OrderDetailsPage />} />
                <Route path="/profile" element={<ProfilePage />} />
              </Route>
            </Route>

            {/* Admin layout routes */}
            <Route element={<AdminRoute />}>
              <Route element={<AdminLayout />}>
                <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                <Route path="/admin/books" element={<AdminBooksPage />} />
                <Route path="/admin/books/add" element={<AdminBookFormPage />} />
                <Route path="/admin/books/edit/:id" element={<AdminBookFormPage />} />
                <Route path="/admin/orders" element={<AdminOrdersPage />} />
                <Route path="/admin/users" element={<AdminUsersPage />} />
              </Route>
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/books" replace />} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
