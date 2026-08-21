import api from './api.js';

export const categoryApi = {
  getCategories: () => api.get('/categories'),
};
