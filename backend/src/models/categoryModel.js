import { supabase } from '../config/supabase.js';

export const categoryModel = {
  async getAll() {
    if (!supabase) {
      throw new Error('Supabase database client is not initialized.');
    }

    const { data, error } = await supabase.from('categories').select('*').order('name');
    if (error) {
      console.error('[categoryModel] Supabase Error on getAll:', error);
      throw new Error(`Database error: ${error.message}`);
    }
    return data || [];
  },

  async findById(id) {
    if (!supabase) {
      throw new Error('Supabase database client is not initialized.');
    }

    const { data, error } = await supabase.from('categories').select('*').eq('id', id).maybeSingle();
    if (error) {
      console.error('[categoryModel] Supabase Error on findById:', error);
      throw new Error(`Database error: ${error.message}`);
    }
    return data || null;
  },

  async create(categoryData) {
    if (!supabase) {
      throw new Error('Supabase database client is not initialized.');
    }

    const newCategory = {
      id: categoryData.id || `cat-${Date.now()}`,
      name: categoryData.name,
      description: categoryData.description || '',
      created_at: new Date().toISOString(),
    };

    const { data, error } = await supabase.from('categories').insert([newCategory]).select().single();
    if (error) {
      console.error('[categoryModel] Supabase Error on create category:', error);
      throw new Error(`Database error: ${error.message}`);
    }
    return data;
  },
};
