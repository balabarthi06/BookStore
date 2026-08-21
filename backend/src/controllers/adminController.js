import { orderService } from '../services/orderService.js';
import { userModel } from '../models/userModel.js';
import { successResponse } from '../utils/response.js';

export const getAdminStats = async (req, res, next) => {
  try {
    const stats = await orderService.getAdminStats();
    return successResponse(res, 'Admin overview statistics fetched successfully', stats);
  } catch (err) {
    next(err);
  }
};

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await userModel.getAllUsers();
    return successResponse(res, 'Users list fetched successfully', users);
  } catch (err) {
    next(err);
  }
};
