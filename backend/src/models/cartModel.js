import { supabase } from '../config/supabase.js';

export const cartModel = {
  async getOrCreateCart(userId) {
    if (!supabase) {
      throw new Error('Supabase database client is not initialized.');
    }

    let { data: cart, error } = await supabase.from('cart').select('*').eq('user_id', userId).maybeSingle();
    if (error) {
      console.error('[cartModel] Supabase Error on getOrCreateCart:', error);
      throw new Error(`Database error: ${error.message}`);
    }

    if (!cart) {
      const { data: newCart, error: createErr } = await supabase
        .from('cart')
        .insert([{ user_id: userId, created_at: new Date().toISOString(), updated_at: new Date().toISOString() }])
        .select()
        .single();

      if (createErr) {
        console.error('[cartModel] Supabase Error on creating cart:', createErr);
        throw new Error(`Database error: ${createErr.message}`);
      }
      cart = newCart;
    }
    return cart;
  },

  async getCartWithItems(userId) {
    const cart = await this.getOrCreateCart(userId);

    const { data: items, error } = await supabase
      .from('cart_items')
      .select('*, books(*)')
      .eq('cart_id', cart.id)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('[cartModel] Supabase Error on getCartWithItems:', error);
      throw new Error(`Database error: ${error.message}`);
    }

    return {
      ...cart,
      items: (items || []).map((ci) => ({
        id: ci.id,
        cart_id: ci.cart_id,
        book_id: ci.book_id,
        quantity: ci.quantity,
        book: ci.books,
      })),
    };
  },

  async addItem(userId, bookId, quantity = 1) {
    const cart = await this.getOrCreateCart(userId);

    // Fetch book stock
    const { data: dbBook, error: bookErr } = await supabase.from('books').select('*').eq('id', bookId).maybeSingle();
    if (bookErr) {
      console.error('[cartModel] Supabase Error on fetching book:', bookErr);
      throw new Error(`Database error: ${bookErr.message}`);
    }
    if (!dbBook) throw new Error('Book not found');
    if (dbBook.stock < 1) throw new Error('Book is out of stock');

    const { data: existing, error: existingErr } = await supabase
      .from('cart_items')
      .select('*')
      .eq('cart_id', cart.id)
      .eq('book_id', bookId)
      .maybeSingle();

    if (existingErr) {
      console.error('[cartModel] Supabase Error on checking existing cart item:', existingErr);
      throw new Error(`Database error: ${existingErr.message}`);
    }

    if (existing) {
      const newQty = existing.quantity + quantity;
      if (newQty > dbBook.stock) {
        throw new Error(`Cannot add more. Maximum available stock is ${dbBook.stock}.`);
      }
      const { data: updated, error } = await supabase
        .from('cart_items')
        .update({ quantity: newQty, updated_at: new Date().toISOString() })
        .eq('id', existing.id)
        .select()
        .single();

      if (error) {
        console.error('[cartModel] Supabase Error on updating cart item quantity:', error);
        throw new Error(`Database error: ${error.message}`);
      }
      return updated;
    } else {
      if (quantity > dbBook.stock) {
        throw new Error(`Cannot add more. Maximum available stock is ${dbBook.stock}.`);
      }
      const { data: created, error } = await supabase
        .from('cart_items')
        .insert([
          {
            cart_id: cart.id,
            book_id: bookId,
            quantity,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        ])
        .select()
        .single();

      if (error) {
        console.error('[cartModel] Supabase Error on inserting cart item:', error);
        throw new Error(`Database error: ${error.message}`);
      }
      return created;
    }
  },

  async updateItemQuantity(cartItemId, userId, quantity) {
    if (quantity < 1) {
      return this.removeItem(cartItemId, userId);
    }

    const cart = await this.getOrCreateCart(userId);

    const { data: ci, error: fetchErr } = await supabase
      .from('cart_items')
      .select('*, books(*)')
      .eq('id', cartItemId)
      .maybeSingle();

    if (fetchErr) {
      console.error('[cartModel] Supabase Error on fetching item for quantity update:', fetchErr);
      throw new Error(`Database error: ${fetchErr.message}`);
    }

    if (!ci || ci.cart_id !== cart.id) throw new Error('Cart item not found');

    if (quantity > ci.books.stock) {
      throw new Error(`Quantity requested (${quantity}) exceeds available stock (${ci.books.stock}).`);
    }

    const { data: updated, error } = await supabase
      .from('cart_items')
      .update({ quantity, updated_at: new Date().toISOString() })
      .eq('id', cartItemId)
      .select()
      .single();

    if (error) {
      console.error('[cartModel] Supabase Error on updating cart item quantity:', error);
      throw new Error(`Database error: ${error.message}`);
    }
    return updated;
  },

  async removeItem(cartItemId, userId) {
    const cart = await this.getOrCreateCart(userId);

    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('id', cartItemId)
      .eq('cart_id', cart.id);

    if (error) {
      console.error('[cartModel] Supabase Error on removing cart item:', error);
      throw new Error(`Database error: ${error.message}`);
    }
    return true;
  },

  async clearCart(userId) {
    const cart = await this.getOrCreateCart(userId);

    const { error } = await supabase.from('cart_items').delete().eq('cart_id', cart.id);
    if (error) {
      console.error('[cartModel] Supabase Error on clearing cart:', error);
      throw new Error(`Database error: ${error.message}`);
    }
    return true;
  },
};
