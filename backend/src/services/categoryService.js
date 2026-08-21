import { categoryModel } from '../models/categoryModel.js';

export const categoryService = {
  async getAllCategories() {
    return categoryModel.getAll();
  },
};
