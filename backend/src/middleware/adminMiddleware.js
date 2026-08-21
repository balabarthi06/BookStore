import { errorResponse } from '../utils/response.js';

export const adminMiddleware = (req, res, next) => {
  const role = req.user?.role ? String(req.user.role).toUpperCase() : '';
  if (!req.user || role !== 'ADMIN') {
    return errorResponse(res, 'Access denied. Administrator privileges required.', 403);
  }
  next();
};
