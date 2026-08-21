import express from 'express';
import { getAdminStats, getAllUsers } from '../controllers/adminController.js';
import { getAllOrders } from '../controllers/orderController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { adminMiddleware } from '../middleware/adminMiddleware.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Administrative dashboard statistics, user management, and global order overview
 */

router.use(authMiddleware, adminMiddleware);

/**
 * @swagger
 * /api/admin/stats:
 *   get:
 *     summary: Retrieve admin dashboard metrics & revenue stats (ADMIN Only)
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard metrics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   type: object
 *                   properties:
 *                     totalRevenue: { type: number, example: 4890.00 }
 *                     totalOrders: { type: integer, example: 12 }
 *                     totalBooks: { type: integer, example: 25 }
 *                     totalUsers: { type: integer, example: 8 }
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - ADMIN role required
 */
router.get('/stats', getAdminStats);

/**
 * @swagger
 * /api/admin/users:
 *   get:
 *     summary: Retrieve list of registered users in system (ADMIN Only)
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: List of registered users retrieved
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   type: array
 *                   items: { $ref: '#/components/schemas/User' }
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - ADMIN role required
 */
router.get('/users', getAllUsers);

/**
 * @swagger
 * /api/admin/orders:
 *   get:
 *     summary: Retrieve all customer orders across the system (ADMIN Only)
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: List of all customer orders
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   type: array
 *                   items: { $ref: '#/components/schemas/Order' }
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - ADMIN role required
 */
router.get('/orders', getAllOrders);

export default router;
