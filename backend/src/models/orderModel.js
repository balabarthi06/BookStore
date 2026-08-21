// import { supabase } from '../config/supabase.js';
// import { cartModel } from './cartModel.js';

// export const orderModel = {
//   async createOrder(userId, shippingData) {
//     if (!supabase) {
//       throw new Error('Supabase database client is not initialized.');
//     }

//     const cart = await cartModel.getCartWithItems(userId);
//     if (!cart.items || cart.items.length === 0) {
//       throw new Error('Your cart is empty. Please add books before checkout.');
//     }

//     // Check stock for all items
//     for (const item of cart.items) {
//       if (!item.book) {
//         throw new Error(`Book item not found.`);
//       }
//       if (item.book.stock < item.quantity) {
//         throw new Error(
//           `Insufficient stock for "${item.book.title}". Available: ${item.book.stock}, Requested: ${item.quantity}.`
//         );
//       }
//     }

//     // Calculate subtotal on backend (NO delivery charge)
//     let subtotal = 0;
//     const orderItemsPayload = cart.items.map((item) => {
//       const itemPrice = Number(item.book.price);
//       const itemTotal = itemPrice * item.quantity;
//       subtotal += itemTotal;
//       return {
//         book_id: item.book.id,
//         book_title: item.book.title,
//         quantity: item.quantity,
//         unit_price: itemPrice,
//         total_price: itemTotal,
//       };
//     });

//     const total_amount = Number(subtotal.toFixed(2));
//     // const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;

//     const newOrder = {
      
//       user_id: userId,
//       total_amount,
//       delivery_charge: 0.00,
//       payment_method: shippingData.payment_method || 'COD',
//       payment_status: shippingData.payment_method === 'MOCK_PAYMENT' ? 'Paid' : 'Pending',
//       order_status: 'Pending',
//       customer_name: shippingData.customer_name,
//       phone: shippingData.phone,
//       address: shippingData.address,
//       city: shippingData.city,
//       pincode: shippingData.pincode,
//       created_at: new Date().toISOString(),
//       updated_at: new Date().toISOString(),
//     };

//     // Supabase order creation
//     const { data: createdOrder, error: orderErr } = await supabase
//       .from('orders')
//       .insert([newOrder])
//       .select()
//       .single();

//     if (orderErr) {
//       console.error('[orderModel] Supabase Error on order creation:', orderErr);
//       throw new Error(`Database error: ${orderErr.message}`);
//     }

//     const itemsWithOrderId = orderItemsPayload.map((oi) => ({
//       ...oi,
//       order_id: createdOrder.id,
//     }));

//     const { error: itemsErr } = await supabase.from('order_items').insert(itemsWithOrderId);
//     if (itemsErr) {
//       console.error('[orderModel] Supabase Error on inserting order items:', itemsErr);
//       throw new Error(`Database error: ${itemsErr.message}`);
//     }

//     // Reduce book stock in Supabase
//     for (const item of cart.items) {
//       const newStock = item.book.stock - item.quantity;
//       const { error: stockErr } = await supabase.from('books').update({ stock: newStock }).eq('id', item.book.id);
//       if (stockErr) {
//         console.error('[orderModel] Supabase Error on updating book stock:', stockErr);
//       }
//     }

//     // Clear cart
//     await cartModel.clearCart(userId);

//     return {
//       ...createdOrder,
//       order_items: itemsWithOrderId,
//     };
//   },

//   async getUserOrders(userId) {
//     if (!supabase) {
//       throw new Error('Supabase database client is not initialized.');
//     }

//     const { data, error } = await supabase
//       .from('orders')
//       .select('*, order_items(*)')
//       .eq('user_id', userId)
//       .order('created_at', { ascending: false });

//     if (error) {
//       console.error('[orderModel] Supabase Error on getUserOrders:', error);
//       throw new Error(`Database error: ${error.message}`);
//     }
//     return data || [];
//   },

//   async getOrderById(orderId) {
//     if (!supabase) {
//       throw new Error('Supabase database client is not initialized.');
//     }

//     const { data, error } = await supabase
//       .from('orders')
//       .select('*, order_items(*)')
//       .eq('id', orderId)
//       .maybeSingle();

//     if (error) {
//       console.error('[orderModel] Supabase Error on getOrderById:', error);
//       throw new Error(`Database error: ${error.message}`);
//     }
//     return data || null;
//   },

//   async getAllOrders() {
//     if (!supabase) {
//       throw new Error('Supabase database client is not initialized.');
//     }

//     const { data, error } = await supabase
//       .from('orders')
//       .select('*, order_items(*)')
//       .order('created_at', { ascending: false });

//     if (error) {
//       console.error('[orderModel] Supabase Error on getAllOrders:', error);
//       throw new Error(`Database error: ${error.message}`);
//     }
//     return data || [];
//   },

//   async updateOrderStatus(orderId, status) {
//     if (!supabase) {
//       throw new Error('Supabase database client is not initialized.');
//     }

//     const validStatuses = ['Pending', 'Processing', 'Confirmed', 'Delivered', 'Cancelled'];
//     if (!validStatuses.includes(status)) {
//       const err = new Error('Invalid order status transition');
//       err.statusCode = 400;
//       throw err;
//     }

//     const order = await this.getOrderById(orderId);
//     if (!order) {
//       const err = new Error('Order not found');
//       err.statusCode = 404;
//       throw err;
//     }

//     const currentStatus = order.order_status || 'Pending';

//     const allowedTransitions = {
//       Pending: ['Processing', 'Cancelled'],
//       Processing: ['Confirmed', 'Cancelled'],
//       Confirmed: ['Delivered', 'Cancelled'],
//       Delivered: [],
//       Cancelled: [],
//     };

//     const validNextList = allowedTransitions[currentStatus] || [];
//     if (!validNextList.includes(status)) {
//       const err = new Error('Invalid order status transition');
//       err.statusCode = 400;
//       throw err;
//     }

//     if (status === 'Cancelled') {
//       // Restore stock only during transition to Cancelled
//       if (order.order_items && order.order_items.length > 0) {
//         for (const item of order.order_items) {
//           const { data: b } = await supabase.from('books').select('stock').eq('id', item.book_id).maybeSingle();
//           if (b) {
//             await supabase.from('books').update({ stock: b.stock + item.quantity }).eq('id', item.book_id);
//           }
//         }
//       }
//     }

//     const { data, error } = await supabase
//       .from('orders')
//       .update({ order_status: status, updated_at: new Date().toISOString() })
//       .eq('id', orderId)
//       .select('*, order_items(*)')
//       .single();

//     if (error) {
//       console.error('[orderModel] Supabase Error on updateOrderStatus:', error);
//       throw new Error(`Database error: ${error.message}`);
//     }
//     return data;
//   },

//   async cancelOrder(orderId, userId, isAdmin = false) {
//     const order = await this.getOrderById(orderId);
//     if (!order) {
//       const err = new Error('Order not found.');
//       err.statusCode = 404;
//       throw err;
//     }

//     if (!isAdmin && order.user_id !== userId) {
//       const err = new Error('Unauthorized to cancel this order.');
//       err.statusCode = 403;
//       throw err;
//     }

//     if (order.order_status === 'Cancelled') {
//       const err = new Error('Order is already cancelled.');
//       err.statusCode = 400;
//       throw err;
//     }

//     if (!isAdmin && !['Pending', 'Processing'].includes(order.order_status)) {
//       const err = new Error(`Order cannot be cancelled because its current status is "${order.order_status}". Cancellation is only permitted for Pending or Processing orders.`);
//       err.statusCode = 400;
//       throw err;
//     }

//     return this.updateOrderStatus(orderId, 'Cancelled');
//   },

//   async getAdminStats() {
//     if (!supabase) {
//       throw new Error('Supabase database client is not initialized.');
//     }

//     const allOrders = await this.getAllOrders();
//     const totalRevenue = allOrders
//       .filter((o) => o.order_status !== 'Cancelled')
//       .reduce((sum, o) => sum + Number(o.total_amount), 0);

//     const totalOrders = allOrders.length;

//     const { count: bCount, error: bErr } = await supabase.from('books').select('*', { count: 'exact', head: true });
//     if (bErr) console.error('[orderModel] Supabase Error on bCount:', bErr);
//     const totalBooks = bCount || 0;

//     const { count: uCount, error: uErr } = await supabase.from('users').select('*', { count: 'exact', head: true });
//     if (uErr) console.error('[orderModel] Supabase Error on uCount:', uErr);
//     const totalUsers = uCount || 0;

//     const { data: ls, error: lsErr } = await supabase.from('books').select('*').lte('stock', 5);
//     if (lsErr) console.error('[orderModel] Supabase Error on low stock books:', lsErr);
//     const lowStockBooks = ls || [];

//     const recentOrders = allOrders.slice(0, 5);

//     return {
//       totalBooks,
//       totalUsers,
//       totalOrders,
//       totalRevenue: Number(totalRevenue.toFixed(2)),
//       lowStockBooks,
//       recentOrders,
//     };
//   },
// };


import { supabase } from '../config/supabase.js';
import { cartModel } from './cartModel.js';

export const orderModel = {
  // ============================================================
  // CREATE ORDER
  // ============================================================
  async createOrder(userId, shippingData) {
    if (!supabase) {
      throw new Error('Supabase database client is not initialized.');
    }

    const cart = await cartModel.getCartWithItems(userId);

    if (!cart.items || cart.items.length === 0) {
      throw new Error(
        'Your cart is empty. Please add books before checkout.'
      );
    }

    // Check stock
    for (const item of cart.items) {
      if (!item.book) {
        throw new Error('Book item not found.');
      }

      if (item.book.stock < item.quantity) {
        throw new Error(
          `Insufficient stock for "${item.book.title}". Available: ${item.book.stock}, Requested: ${item.quantity}.`
        );
      }
    }

    // Calculate total
    let subtotal = 0;

    const orderItemsPayload = cart.items.map((item) => {
      const itemPrice = Number(item.book.price);
      const itemTotal = Number(
        (itemPrice * item.quantity).toFixed(2)
      );

      subtotal += itemTotal;

      return {
        book_id: item.book.id,
        book_title: item.book.title,
        quantity: item.quantity,
        unit_price: itemPrice,
        total_price: itemTotal,
      };
    });

    const total_amount = Number(subtotal.toFixed(2));

    const newOrder = {
      user_id: userId,
      total_amount,
      delivery_charge: 0.0,
      payment_method: shippingData.payment_method || 'COD',
      payment_status:
        shippingData.payment_method === 'MOCK_PAYMENT'
          ? 'Paid'
          : 'Pending',
      order_status: 'Pending',
      customer_name: shippingData.customer_name,
      phone: shippingData.phone,
      address: shippingData.address,
      city: shippingData.city,
      pincode: shippingData.pincode,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // Create order
    const {
      data: createdOrder,
      error: orderErr,
    } = await supabase
      .from('orders')
      .insert([newOrder])
      .select()
      .single();

    if (orderErr) {
      console.error(
        '[orderModel] Supabase order creation error:',
        orderErr
      );

      throw new Error(
        `Database error: ${orderErr.message}`
      );
    }

    // Create order items
    const itemsWithOrderId = orderItemsPayload.map((item) => ({
      ...item,
      order_id: createdOrder.id,
    }));

    const { error: itemsErr } = await supabase
      .from('order_items')
      .insert(itemsWithOrderId);

    if (itemsErr) {
      console.error(
        '[orderModel] Supabase order items error:',
        itemsErr
      );

      throw new Error(
        `Database error: ${itemsErr.message}`
      );
    }

    // Reduce stock
    for (const item of cart.items) {
      const newStock =
        Number(item.book.stock) - Number(item.quantity);

      const { error: stockErr } = await supabase
        .from('books')
        .update({
          stock: newStock,
          updated_at: new Date().toISOString(),
        })
        .eq('id', item.book.id);

      if (stockErr) {
        console.error(
          '[orderModel] Supabase stock update error:',
          stockErr
        );

        throw new Error(
          `Stock update error: ${stockErr.message}`
        );
      }
    }

    // Clear cart
    await cartModel.clearCart(userId);

    return {
      ...createdOrder,
      order_items: itemsWithOrderId,
    };
  },

  // ============================================================
  // GET USER ORDERS
  // ============================================================
  async getUserOrders(userId) {
    if (!supabase) {
      throw new Error(
        'Supabase database client is not initialized.'
      );
    }

    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*)')
      .eq('user_id', userId)
      .order('created_at', {
        ascending: false,
      });

    if (error) {
      console.error(
        '[orderModel] getUserOrders error:',
        error
      );

      throw new Error(
        `Database error: ${error.message}`
      );
    }

    return data || [];
  },

  // ============================================================
  // GET SINGLE ORDER
  // ============================================================
  async getOrderById(orderId) {
    if (!supabase) {
      throw new Error(
        'Supabase database client is not initialized.'
      );
    }

    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*)')
      .eq('id', orderId)
      .maybeSingle();

    if (error) {
      console.error(
        '[orderModel] getOrderById error:',
        error
      );

      throw new Error(
        `Database error: ${error.message}`
      );
    }

    return data || null;
  },

  // ============================================================
  // GET ALL ORDERS - ADMIN
  // ============================================================
  async getAllOrders() {
    if (!supabase) {
      throw new Error(
        'Supabase database client is not initialized.'
      );
    }

    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*)')
      .order('created_at', {
        ascending: false,
      });

    if (error) {
      console.error(
        '[orderModel] getAllOrders error:',
        error
      );

      throw new Error(
        `Database error: ${error.message}`
      );
    }

    return data || [];
  },

  // ============================================================
  // UPDATE ORDER STATUS
  // ============================================================
  async updateOrderStatus(orderId, status) {
    if (!supabase) {
      throw new Error(
        'Supabase database client is not initialized.'
      );
    }

    const validStatuses = [
      'Pending',
      'Processing',
      'Confirmed',
      'Delivered',
      'Cancelled',
    ];

    if (!validStatuses.includes(status)) {
      const err = new Error(
        'Invalid order status transition'
      );

      err.statusCode = 400;
      throw err;
    }

    const order = await this.getOrderById(orderId);

    if (!order) {
      const err = new Error('Order not found');

      err.statusCode = 404;
      throw err;
    }

    const currentStatus =
      order.order_status || 'Pending';

    const allowedTransitions = {
      Pending: ['Processing', 'Cancelled'],
      Processing: ['Confirmed', 'Cancelled'],
      Confirmed: ['Delivered', 'Cancelled'],
      Delivered: [],
      Cancelled: [],
    };

    const validNextList =
      allowedTransitions[currentStatus] || [];

    if (!validNextList.includes(status)) {
      const err = new Error(
        'Invalid order status transition'
      );

      err.statusCode = 400;
      throw err;
    }

    // Restore stock when cancelled
    if (status === 'Cancelled') {
      if (
        order.order_items &&
        order.order_items.length > 0
      ) {
        for (const item of order.order_items) {
          const {
            data: book,
            error: bookError,
          } = await supabase
            .from('books')
            .select('stock')
            .eq('id', item.book_id)
            .maybeSingle();

          if (bookError) {
            console.error(
              '[orderModel] Stock lookup error:',
              bookError
            );
            continue;
          }

          if (book) {
            await supabase
              .from('books')
              .update({
                stock:
                  Number(book.stock) +
                  Number(item.quantity),
                updated_at:
                  new Date().toISOString(),
              })
              .eq('id', item.book_id);
          }
        }
      }
    }

    const { data, error } = await supabase
      .from('orders')
      .update({
        order_status: status,
        updated_at: new Date().toISOString(),
      })
      .eq('id', orderId)
      .select('*, order_items(*)')
      .single();

    if (error) {
      console.error(
        '[orderModel] updateOrderStatus error:',
        error
      );

      throw new Error(
        `Database error: ${error.message}`
      );
    }

    return data;
  },

  // ============================================================
  // CANCEL ORDER
  // ============================================================
  async cancelOrder(
    orderId,
    userId,
    isAdmin = false
  ) {
    const order =
      await this.getOrderById(orderId);

    if (!order) {
      const err = new Error(
        'Order not found.'
      );

      err.statusCode = 404;
      throw err;
    }

    if (
      !isAdmin &&
      order.user_id !== userId
    ) {
      const err = new Error(
        'Unauthorized to cancel this order.'
      );

      err.statusCode = 403;
      throw err;
    }

    if (
      order.order_status === 'Cancelled'
    ) {
      const err = new Error(
        'Order is already cancelled.'
      );

      err.statusCode = 400;
      throw err;
    }

    if (
      !isAdmin &&
      !['Pending', 'Processing'].includes(
        order.order_status
      )
    ) {
      const err = new Error(
        `Order cannot be cancelled because its current status is "${order.order_status}". Cancellation is only permitted for Pending or Processing orders.`
      );

      err.statusCode = 400;
      throw err;
    }

    return this.updateOrderStatus(
      orderId,
      'Cancelled'
    );
  },

  // ============================================================
  // ADMIN DASHBOARD STATISTICS
  // ============================================================
  async getAdminStats() {
    if (!supabase) {
      throw new Error(
        'Supabase database client is not initialized.'
      );
    }

    // ----------------------------------------------------------
    // TOTAL BOOKS
    // ----------------------------------------------------------
    const {
      count: totalBooks,
      error: booksError,
    } = await supabase
      .from('books')
      .select('id', {
        count: 'exact',
        head: true,
      });

    if (booksError) {
      console.error(
        '[Admin Stats] Books count error:',
        booksError
      );

      throw new Error(
        `Books count error: ${booksError.message}`
      );
    }

    // ----------------------------------------------------------
    // TOTAL USERS
    // ----------------------------------------------------------
    const {
      count: totalUsers,
      error: usersError,
    } = await supabase
      .from('users')
      .select('id', {
        count: 'exact',
        head: true,
      });

    if (usersError) {
      console.error(
        '[Admin Stats] Users count error:',
        usersError
      );

      throw new Error(
        `Users count error: ${usersError.message}`
      );
    }

    // ----------------------------------------------------------
    // ALL ORDERS
    // ----------------------------------------------------------
    const {
      data: orders,
      error: ordersError,
    } = await supabase
      .from('orders')
      .select(
        'id, total_amount, order_status, customer_name, created_at'
      )
      .order('created_at', {
        ascending: false,
      });

    if (ordersError) {
      console.error(
        '[Admin Stats] Orders error:',
        ordersError
      );

      throw new Error(
        `Orders error: ${ordersError.message}`
      );
    }

    const allOrders = orders || [];

    // ----------------------------------------------------------
    // TOTAL ORDERS
    // ----------------------------------------------------------
    const totalOrders =
      allOrders.length;

    // ----------------------------------------------------------
    // TOTAL REVENUE
    // Cancelled orders are excluded
    // ----------------------------------------------------------
    const totalRevenue = allOrders
      .filter(
        (order) =>
          order.order_status !== 'Cancelled'
      )
      .reduce(
        (sum, order) =>
          sum +
          Number(
            order.total_amount || 0
          ),
        0
      );

    // ----------------------------------------------------------
    // LOW STOCK BOOKS
    // ----------------------------------------------------------
    const {
      data: lowStockBooks,
      error: stockError,
    } = await supabase
      .from('books')
      .select('*')
      .lte('stock', 5)
      .order('stock', {
        ascending: true,
      });

    if (stockError) {
      console.error(
        '[Admin Stats] Low stock error:',
        stockError
      );

      throw new Error(
        `Low stock error: ${stockError.message}`
      );
    }

    // ----------------------------------------------------------
    // RECENT ORDERS
    // ----------------------------------------------------------
    const recentOrders =
      allOrders.slice(0, 5);

    // ----------------------------------------------------------
    // FINAL RESPONSE
    // ----------------------------------------------------------
    const stats = {
      overview: {
        totalBooks: totalBooks || 0,
        totalUsers: totalUsers || 0,
        totalOrders,
        totalRevenue:
          Number(
            totalRevenue.toFixed(2)
          ),
      },

      lowStockBooks:
        lowStockBooks || [],

      recentOrders,
    };

    console.log(
      '========================================'
    );
    console.log('ADMIN DASHBOARD STATS');
    console.log(
      '========================================'
    );
    console.log(
      'Total Books:',
      stats.overview.totalBooks
    );
    console.log(
      'Total Users:',
      stats.overview.totalUsers
    );
    console.log(
      'Total Orders:',
      stats.overview.totalOrders
    );
    console.log(
      'Total Revenue:',
      stats.overview.totalRevenue
    );
    console.log(
      'Low Stock Books:',
      stats.lowStockBooks.length
    );
    console.log(
      'Recent Orders:',
      stats.recentOrders.length
    );
    console.log(
      '========================================'
    );

    return stats;
  },
};