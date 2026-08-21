import { authService } from '../services/authService.js';
import { validateRegister, validateLogin } from '../validators/authValidator.js';
import { errorResponse } from '../utils/response.js';

export const register = async (req, res, next) => {
  try {
    const { isValid, errors } = validateRegister(req.body);
    if (!isValid) {
      return errorResponse(res, 'Validation failed', 400, errors);
    }

    const result = await authService.register(req.body);
    return res.status(201).json({
      success: true,
      message: 'Registration successful',
      user: result.user,
      data: result.user,
    });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { isValid, errors } = validateLogin(req.body);
    if (!isValid) {
      return errorResponse(res, 'Validation failed', 400, errors);
    }

    const result = await authService.login(req.body);
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token: result.token,
      user: result.user,
      data: {
        token: result.token,
        user: result.user,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const getCurrentUser = async (req, res, next) => {
  try {
    const user = await authService.getCurrentUser(req.user.id);
    return res.status(200).json({
      success: true,
      message: 'Current user profile fetched successfully',
      user,
      data: user,
    });
  } catch (err) {
    next(err);
  }
};
