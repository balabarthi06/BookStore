import { cartService } from '../services/cartService.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const getCart = async (req, res, next) => {
  try {
    const cart = await cartService.getCart(req.user.id);
    return successResponse(res, 'Cart fetched successfully', cart);
  } catch (err) {
    next(err);
  }
};

export const addToCart = async (req, res, next) => {
  try {
    const { book_id, quantity } = req.body;
    if (!book_id) {
      return errorResponse(res, 'book_id is required', 400);
    }
    const qty = Number(quantity) || 1;
    if (qty <= 0) {
      return errorResponse(res, 'Quantity must be greater than 0', 400);
    }

    const item = await cartService.addToCart(req.user.id, book_id, qty);
    return successResponse(res, 'Item added to cart successfully', item, 201);
  } catch (err) {
    next(err);
  }
};

export const updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    if (quantity === undefined || isNaN(Number(quantity))) {
      return errorResponse(res, 'Valid quantity is required', 400);
    }

    const updated = await cartService.updateCartItem(req.user.id, req.params.id, Number(quantity));
    return successResponse(res, 'Cart item updated successfully', updated);
  } catch (err) {
    next(err);
  }
};

export const removeFromCart = async (req, res, next) => {
  try {
    await cartService.removeFromCart(req.user.id, req.params.id);
    return successResponse(res, 'Item removed from cart successfully');
  } catch (err) {
    next(err);
  }
};

export const clearCart = async (req, res, next) => {
  try {
    await cartService.clearCart(req.user.id);
    return successResponse(res, 'Cart cleared successfully');
  } catch (err) {
    next(err);
  }
};
