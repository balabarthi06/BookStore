// import bcrypt from 'bcryptjs';
// import { userModel } from '../models/userModel.js';
// import { generateToken } from '../utils/jwt.js';

// export const authService = {
//   async register(userData) {
//     const cleanEmail = userData.email ? userData.email.trim().toLowerCase() : '';
//     const cleanName = userData.name ? userData.name.trim() : '';
//     const cleanPassword = userData.password ? userData.password.trim() : '';

//     if (!cleanEmail || !cleanPassword || !cleanName) {
//       const err = new Error('Name, email, and password are required.');
//       err.statusCode = 400;
//       throw err;
//     }

//     const existingUser = await userModel.findByEmail(cleanEmail);
//     if (existingUser) {
//       const err = new Error('An account with this email already exists.');
//       err.statusCode = 400;
//       throw err;
//     }

//     const hashedPassword = await bcrypt.hash(cleanPassword, 10);

//     const newUser = await userModel.create({
//       name: cleanName,
//       email: cleanEmail,
//       password: hashedPassword,
//       role: 'USER',
//     });

//     const { password, ...userResponse } = newUser;

//     // Do NOT generate token or auto-login upon registration.
//     return {
//       user: userResponse,
//       message: 'Registration successful. Please log in.',
//     };
//   },

//   async login({ email, password }) {
//     const cleanEmail = email ? email.trim().toLowerCase() : '';
//     const cleanPassword = password ? password.trim() : '';

//     if (!cleanEmail || !cleanPassword) {
//       const err = new Error('Invalid email or password.');
//       err.statusCode = 401;
//       throw err;
//     }

//     const user = await userModel.findByEmail(cleanEmail);

//     if (!user) {
//       const err = new Error('Invalid email or password.');
//       err.statusCode = 401;
//       throw err;
//     }

//     // Verify password against stored hash or plain text
//     let isMatch = false;
//     if (user.password) {
//       if (user.password === cleanPassword) {
//         isMatch = true;
//       } else {
//         try {
//           isMatch = await bcrypt.compare(cleanPassword, user.password);
//         } catch (e) {
//           isMatch = false;
//         }
//       }
//     }

//     if (!isMatch) {
//       const err = new Error('Invalid email or password.');
//       err.statusCode = 401;
//       throw err;
//     }

//     const token = generateToken({
//       id: user.id,
//       name: user.name,
//       email: user.email,
//       role: user.role,
//     });

//     const { password: userPass, ...userResponse } = user;

//     return {
//       user: userResponse,
//       token,
//     };
//   },

//   async getCurrentUser(userId) {
//     const user = await userModel.findById(userId);
//     if (!user) {
//       const err = new Error('User not found');
//       err.statusCode = 404;
//       throw err;
//     }
//     return user;
//   },
// };


import bcrypt from 'bcryptjs';
import { userModel } from '../models/userModel.js';
import { generateToken } from '../utils/jwt.js';

export const authService = {
  async register(userData) {
    const cleanEmail = userData.email?.trim().toLowerCase() || '';
    const cleanName = userData.name?.trim() || '';
    const cleanPassword = userData.password?.trim() || '';

    if (!cleanEmail || !cleanPassword || !cleanName) {
      const err = new Error(
        'Name, email, and password are required.'
      );
      err.statusCode = 400;
      throw err;
    }

    // Check whether user already exists
    const existingUser = await userModel.findByEmail(cleanEmail);

    if (existingUser) {
      const err = new Error(
        'An account with this email already exists.'
      );
      err.statusCode = 409;
      throw err;
    }

    // Hash password before storing in database
    const password_hash = await bcrypt.hash(cleanPassword, 10);

    // Save user to Supabase
    const newUser = await userModel.create({
      name: cleanName,
      email: cleanEmail,
      password_hash,
      role: 'USER',
    });

    // Never send password hash to frontend
    const userResponse = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      created_at: newUser.created_at,
      updated_at: newUser.updated_at,
    };

    return {
      user: userResponse,
      message: 'Registration successful. Please log in.',
    };
  },

  async login({ email, password }) {
    const cleanEmail = email?.trim().toLowerCase() || '';
    const cleanPassword = password?.trim() || '';

    if (!cleanEmail || !cleanPassword) {
      const err = new Error(
        'Invalid email or password.'
      );
      err.statusCode = 401;
      throw err;
    }

    // Find user from Supabase
    const user = await userModel.findByEmail(cleanEmail);

    if (!user) {
      const err = new Error(
        'Invalid email or password.'
      );
      err.statusCode = 401;
      throw err;
    }

    // Compare entered password with bcrypt hash
    const isMatch = await bcrypt.compare(
      cleanPassword,
      user.password_hash
    );

    if (!isMatch) {
      const err = new Error(
        'Invalid email or password.'
      );
      err.statusCode = 401;
      throw err;
    }

    // Generate JWT
    const token = generateToken({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

    // Never send password_hash to frontend
    const userResponse = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      created_at: user.created_at,
      updated_at: user.updated_at,
    };

    return {
      user: userResponse,
      token,
    };
  },

  async getCurrentUser(userId) {
    const user = await userModel.findById(userId);

    if (!user) {
      const err = new Error('User not found');
      err.statusCode = 404;
      throw err;
    }

    return user;
  },
};