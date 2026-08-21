import { orderService } from '../services/orderService.js';
import { validateOrder } from '../validators/orderValidator.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const createOrder = async (req, res, next) => {
  try {
    const { isValid, errors } = validateOrder(req.body);
    if (!isValid) {
      return errorResponse(res, 'Validation failed', 400, errors);
    }

    const newOrder = await orderService.createOrder(req.user.id, req.body);
    return successResponse(res, 'Order placed successfully', newOrder, 201);
  } catch (err) {
    next(err);
  }
};

export const getUserOrders = async (req, res, next) => {
  try {
    const orders = await orderService.getUserOrders(req.user.id);
    return successResponse(res, 'Orders fetched successfully', orders);
  } catch (err) {
    next(err);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const isAdmin = req.user.role === 'ADMIN';
    const order = await orderService.getOrderById(req.params.id, req.user.id, isAdmin);
    return successResponse(res, 'Order details fetched successfully', order);
  } catch (err) {
    next(err);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const status = req.body.status || req.body.order_status;
    const allowedStatuses = ['Pending', 'Processing', 'Confirmed', 'Delivered', 'Cancelled'];

    if (!status || !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order status transition',
      });
    }

    const updated = await orderService.updateOrderStatus(req.params.id, status);
    const message = status === 'Cancelled' ? 'Order cancelled successfully' : `Order status updated to ${status}.`;
    return successResponse(res, message, updated);
  } catch (err) {
    if (err.statusCode === 400 || (err.message && (err.message.toLowerCase().includes('invalid') || err.message.toLowerCase().includes('cancelled')))) {
      return res.status(400).json({
        success: false,
        message: err.message || 'Invalid order status transition',
      });
    }
    next(err);
  }
};

export const getAllOrders = async (req, res, next) => {
  try {
    const orders = await orderService.getAllOrders();
    return successResponse(res, 'All customer orders fetched successfully', orders);
  } catch (err) {
    next(err);
  }
};

export const cancelOrder = async (req, res, next) => {
  try {
    const isAdmin = req.user.role === 'ADMIN';
    const cancelled = await orderService.cancelOrder(req.params.id, req.user.id, isAdmin);
    return successResponse(res, 'Order cancelled successfully', cancelled);
  } catch (err) {
    next(err);
  }
};
