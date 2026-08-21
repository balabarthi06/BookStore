import api from './api.js';

export const adminApi = {
  getAdminStats: () => api.get('/admin/stats'),
  getAllUsers: () => api.get('/admin/users'),
  getAllOrders: () => api.get('/admin/orders'),
  updateOrderStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
};
