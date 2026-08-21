import api from './api.js';

export const cartApi = {
  getCart: () => api.get('/cart'),
  addToCart: (book_id, quantity = 1) => api.post('/cart', { book_id, quantity }),
  updateCartItem: (id, quantity) => api.put(`/cart/${id}`, { quantity }),
  removeFromCart: (id) => api.delete(`/cart/${id}`),
  clearCart: () => api.delete('/cart'),
};
