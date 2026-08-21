import { categoryService } from '../services/categoryService.js';
import { successResponse } from '../utils/response.js';

export const getCategories = async (req, res, next) => {
  try {
    const categories = await categoryService.getAllCategories();
    return successResponse(res, 'Categories fetched successfully', categories);
  } catch (err) {
    next(err);
  }
};
