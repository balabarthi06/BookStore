import { cartModel } from '../models/cartModel.js';

export const cartService = {
  async getCart(userId) {
    const cart = await cartModel.getCartWithItems(userId);

    // Calculate subtotal, delivery fee, tax, and total on backend
    let subtotal = 0;
    const items = cart.items.map((item) => {
      const price = item.book ? Number(item.book.price) : 0;
      const total = price * item.quantity;
      subtotal += total;
      return {
        ...item,
        unit_price: price,
        item_total: Number(total.toFixed(2)),
      };
    });

    const total = Number(subtotal.toFixed(2));

    return {
      id: cart.id,
      user_id: cart.user_id,
      items,
      subtotal: Number(subtotal.toFixed(2)),
      total,
    };
  },

  async addToCart(userId, bookId, quantity) {
    return cartModel.addItem(userId, bookId, quantity);
  },

  async updateCartItem(userId, cartItemId, quantity) {
    return cartModel.updateItemQuantity(cartItemId, userId, quantity);
  },

  async removeFromCart(userId, cartItemId) {
    return cartModel.removeItem(cartItemId, userId);
  },

  async clearCart(userId) {
    return cartModel.clearCart(userId);
  },
};
