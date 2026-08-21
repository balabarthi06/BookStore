// import { supabase } from '../config/supabase.js';

// export const userModel = {
//   async findByEmail(email) {
//     if (!supabase) {
//       throw new Error('Supabase database client is not initialized.');
//     }
//     const cleanEmail = email ? email.trim().toLowerCase() : '';
//     const { data, error } = await supabase
//       .from('users')
//       .select('*')
//       .ilike('email', cleanEmail)
//       .maybeSingle();

//     if (error) {
//       console.error('[userModel] Supabase Error on findByEmail:', error);
//       throw new Error(`Database error: ${error.message}`);
//     }
//     return data || null;
//   },

//   async findById(id) {
//     if (!supabase) {
//       throw new Error('Supabase database client is not initialized.');
//     }
//     const { data, error } = await supabase
//       .from('users')
//       .select('id, name, email, role, created_at, updated_at')
//       .eq('id', id)
//       .maybeSingle();

//     if (error) {
//       console.error('[userModel] Supabase Error on findById:', error);
//       throw new Error(`Database error: ${error.message}`);
//     }
//     return data || null;
//   },

//   async create(userData) {
//     if (!supabase) {
//       throw new Error('Supabase database client is not initialized.');
//     }
//     const newUser = {
//       id: userData.id || `usr-${Date.now()}`,
//       name: userData.name,
//       email: userData.email,
//       password: userData.password,
//       role: userData.role || 'USER',
//       created_at: new Date().toISOString(),
//       updated_at: new Date().toISOString(),
//     };

//     const { data, error } = await supabase.from('users').insert([newUser]).select().single();
//     if (error) {
//       console.error('[userModel] Supabase Error on create user:', error);
//       const err = new Error(`Database error: ${error.message}`);
//       err.statusCode = 400;
//       throw err;
//     }
//     return data;
//   },

//   async getAllUsers() {
//     if (!supabase) {
//       throw new Error('Supabase database client is not initialized.');
//     }
//     const { data, error } = await supabase
//       .from('users')
//       .select('id, name, email, role, created_at')
//       .order('created_at', { ascending: false });

//     if (error) {
//       console.error('[userModel] Supabase Error on getAllUsers:', error);
//       throw new Error(`Database error: ${error.message}`);
//     }
//     return data || [];
//   },
// };

import { supabase } from "../config/supabase.js";

export const userModel = {
  async findByEmail(email) {
    if (!supabase) {
      throw new Error("Supabase database client is not initialized.");
    }

    const cleanEmail = email?.trim().toLowerCase();

    const { data, error } = await supabase
      .from("users")
      .select("*")
      .ilike("email", cleanEmail)
      .maybeSingle();

    if (error) {
      console.error("[userModel] findByEmail error:", error);
      throw new Error(`Database error: ${error.message}`);
    }

    return data || null;
  },

  async findById(id) {
    if (!supabase) {
      throw new Error("Supabase database client is not initialized.");
    }

    const { data, error } = await supabase
      .from("users")
      .select("id, name, email, role, created_at, updated_at")
      .eq("id", id)
      .maybeSingle();

    if (error) {
      console.error("[userModel] findById error:", error);
      throw new Error(`Database error: ${error.message}`);
    }

    return data || null;
  },

  async create(userData) {
    if (!supabase) {
      throw new Error("Supabase database client is not initialized.");
    }

    // IMPORTANT:
    // Do NOT generate an id here.
    // Supabase PostgreSQL will generate the UUID automatically.
    const newUser = {
      name: userData.name,
      email: userData.email.trim().toLowerCase(),
      password_hash: userData.password_hash,
      role: userData.role || "USER",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    console.log("[userModel] Creating user in Supabase:", {
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    });

    const { data, error } = await supabase
      .from("users")
      .insert([newUser])
      .select()
      .single();

    if (error) {
      console.error("[userModel] Supabase create user error:", error);

      const err = new Error(`Database error: ${error.message}`);

      err.statusCode = 400;
      err.code = error.code;

      throw err;
    }

    console.log("[userModel] User successfully saved. ID:", data.id);

    return data;
  },

  async getAllUsers() {
    if (!supabase) {
      throw new Error("Supabase database client is not initialized.");
    }

    const { data, error } = await supabase
      .from("users")
      .select("id, name, email, role, created_at")
      .order("created_at", {
        ascending: false,
      });

    if (error) {
      console.error("[userModel] Supabase getAllUsers error:", error);

      throw new Error(`Database error: ${error.message}`);
    }

    return data || [];
  },
};
