import { supabase } from '../config/supabase.js';

export const bookModel = {
  async findFiltered({
    search = '',
    category = '',
    minPrice,
    maxPrice,
    sort = 'newest',
    order,
    page = 1,
    limit = 12,
  }) {
    if (!supabase) {
      throw new Error('Supabase database client is not initialized.');
    }

    let query = supabase.from('books').select('*, categories(id, name)', { count: 'exact' });

    if (search) {
      query = query.or(`title.ilike.%${search}%,author.ilike.%${search}%`);
    }
    if (category) {
      query = query.eq('category_id', category);
    }
    if (minPrice !== undefined && minPrice !== null && minPrice !== '') {
      query = query.gte('price', Number(minPrice));
    }
    if (maxPrice !== undefined && maxPrice !== null && maxPrice !== '') {
      query = query.lte('price', Number(maxPrice));
    }

    if (sort === 'price_asc' || (sort === 'price' && order === 'asc')) query = query.order('price', { ascending: true });
    else if (sort === 'price_desc' || (sort === 'price' && order === 'desc')) query = query.order('price', { ascending: false });
    else if (sort === 'rating_desc' || (sort === 'rating' && order === 'desc') || sort === 'rating') query = query.order('rating', { ascending: false });
    else if (sort === 'title_asc' || (sort === 'title' && order === 'asc')) query = query.order('title', { ascending: true });
    else query = query.order('created_at', { ascending: false });

    const from = (page - 1) * limit;
    const to = from + limit - 1;
    query = query.range(from, to);

    const { data, error, count } = await query;
    if (error) {
      console.error('[bookModel] Supabase query error:', error);
      throw new Error(`Database error: ${error.message}`);
    }

    return {
      books: data || [],
      total: count !== null && count !== undefined ? count : (data || []).length,
      page: Number(page),
      limit: Number(limit),
    };
  },

  async findById(id) {
    if (!supabase) {
      throw new Error('Supabase database client is not initialized.');
    }

    const { data, error } = await supabase
      .from('books')
      .select('*, categories(id, name, description)')
      .eq('id', id)
      .maybeSingle();

    if (error) {
      console.error('[bookModel] Supabase Error on findById:', error);
      throw new Error(`Database error: ${error.message}`);
    }
    return data || null;
  },

  async create(bookData) {
    if (!supabase) {
      throw new Error('Supabase database client is not initialized.');
    }

    const newBook = {
      title: bookData.title,
      author: bookData.author,
      description: bookData.description || '',
      category_id: bookData.category_id,
      price: Number(bookData.price),
      stock: Number(bookData.stock),
      rating: Number(bookData.rating || 4.5),
      image_url: bookData.image_url || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600',
      published_year: Number(bookData.published_year || 2024),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase.from('books').insert([newBook]).select().single();
    if (error) {
      console.error('[bookModel] Supabase Error on create book:', error);
      throw new Error(`Database error: ${error.message}`);
    }
    return data;
  },

  async update(id, bookData) {
    if (!supabase) {
      throw new Error('Supabase database client is not initialized.');
    }

    const { data, error } = await supabase
      .from('books')
      .update({
        ...bookData,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('[bookModel] Supabase Error on update book:', error);
      throw new Error(`Database error: ${error.message}`);
    }
    return data;
  },

  async delete(id) {
    if (!supabase) {
      throw new Error('Supabase database client is not initialized.');
    }

    const { count: orderRefCount, error: refErr } = await supabase
      .from('order_items')
      .select('*', { count: 'exact', head: true })
      .eq('book_id', id);

    if (!refErr && orderRefCount && orderRefCount > 0) {
      const err = new Error('Cannot delete this book because it is referenced in existing customer orders.');
      err.statusCode = 400;
      throw err;
    }

    await supabase.from('cart_items').delete().eq('book_id', id);

    const { error } = await supabase.from('books').delete().eq('id', id);
    if (error) {
      console.error('[bookModel] Supabase Error on delete book:', error);
      if (error.code === '23503') {
        const err = new Error('Cannot delete this book because it is referenced in existing orders or cart items.');
        err.statusCode = 400;
        throw err;
      }
      throw new Error(`Database error: ${error.message}`);
    }
    return true;
  },

  async updateStock(id, newStock) {
    return this.update(id, { stock: newStock });
  },

  async getLowStockBooks(threshold = 5) {
    if (!supabase) {
      throw new Error('Supabase database client is not initialized.');
    }

    const { data, error } = await supabase.from('books').select('*').lte('stock', threshold);
    if (error) {
      console.error('[bookModel] Supabase Error on getLowStockBooks:', error);
      throw new Error(`Database error: ${error.message}`);
    }
    return data || [];
  },

  async getTotalCount() {
    if (!supabase) {
      throw new Error('Supabase database client is not initialized.');
    }

    const { count, error } = await supabase.from('books').select('*', { count: 'exact', head: true });
    if (error) {
      console.error('[bookModel] Supabase Error on getTotalCount:', error);
      throw new Error(`Database error: ${error.message}`);
    }
    return count || 0;
  },
};
