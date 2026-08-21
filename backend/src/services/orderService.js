import { orderModel } from '../models/orderModel.js';

export const orderService = {
  async createOrder(userId, shippingData) {
    return orderModel.createOrder(userId, shippingData);
  },

  async getUserOrders(userId) {
    return orderModel.getUserOrders(userId);
  },

  async getOrderById(orderId, userId, isAdmin = false) {
    const order = await orderModel.getOrderById(orderId);
    if (!order) {
      const err = new Error('Order not found.');
      err.statusCode = 404;
      throw err;
    }

    if (!isAdmin && order.user_id !== userId) {
      const err = new Error('Unauthorized to view this order.');
      err.statusCode = 403;
      throw err;
    }

    return order;
  },

  async getAllOrders() {
    return orderModel.getAllOrders();
  },

  async updateOrderStatus(orderId, status) {
    return orderModel.updateOrderStatus(orderId, status);
  },

  async cancelOrder(orderId, userId, isAdmin = false) {
    return orderModel.cancelOrder(orderId, userId, isAdmin);
  },

  async getAdminStats() {
    return orderModel.getAdminStats();
  },
};
