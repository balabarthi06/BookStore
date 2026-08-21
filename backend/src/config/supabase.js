// import { createClient } from '@supabase/supabase-js';

// const SUPABASE_URL = process.env.SUPABASE_URL;
// const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

// const isConfigured =
//   SUPABASE_URL &&
//   SUPABASE_SERVICE_ROLE_KEY &&
//   !SUPABASE_URL.includes('your_supabase_project') &&
//   !SUPABASE_URL.includes('your-supabase-project') &&
//   !SUPABASE_URL.includes('your_supabase_url');

// export let supabase = null;

// if (isConfigured) {
//   try {
//     supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
//   } catch (err) {
//     console.error('[Supabase Client Initialization Error]', err.message);
//   }
// }

// /**
//  * Executes a REAL database query against Supabase to verify connectivity
//  */
// export async function checkDatabaseConnection() {
//   if (!supabase) {
//     return {
//       connected: false,
//       error: 'Supabase client is not configured (missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env).',
//     };
//   }

//   try {
//     const { data, error } = await supabase.from('users').select('id').limit(1);
//     if (error) {
//       console.error('[Supabase DB Check Error]', error.message);
//       return {
//         connected: false,
//         error: error.message,
//       };
//     }
//     return {
//       connected: true,
//       data,
//     };
//   } catch (err) {
//     console.error('[Supabase DB Check Exception]', err.message);
//     return {
//       connected: false,
//       error: err.message,
//     };
//   }
// }


import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const SUPABASE_URL = process.env.SUPABASE_URL?.trim();
const SUPABASE_SERVICE_ROLE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  throw new Error(
    'Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY'
  );
}

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

export async function checkDatabaseConnection() {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('id')
      .limit(1);

    if (error) {
      console.error('❌ Supabase DB Error:', error.message);

      return {
        connected: false,
        error: error.message
      };
    }

    console.log('✅ Supabase database connected');

    return {
      connected: true,
      data
    };
  } catch (error) {
    console.error('❌ Supabase connection error:', error.message);

    return {
      connected: false,
      error: error.message
    };
  }
}