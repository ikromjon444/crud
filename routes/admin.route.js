const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');

/**
 * @swagger
 * tags:
 *   name: Admins
 *   description: CRUD operations for Admins
 */

/**
 * @swagger
 * /admins:
 *   post:
 *     summary: Create a new Admin
 *     tags: [Admins]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - login
 *               - hashed_password
 *             properties:
 *               name:
 *                 type: string
 *                 example: "ikromjon"
 *               login:
 *                 type: string
 *                 example: "admin123"
 *               hashed_password:
 *                 type: string
 *                 example: "password"
 *               is_active:
 *                 type: boolean
 *                 example: true
 *               is_creator:
 *                 type: boolean
 *                 example: false
 *               hashed_refresh_token:
 *                 type: string
 *                 example: "token"
 *     responses:
 *       201:
 *         description: Admin successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', adminController.createAdmin);

/**
 * @swagger
 * /admins:
 *   get:
 *     summary: Get all Admins
 *     tags: [Admins]
 *     responses:
 *       200:
 *         description: List of admins fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', adminController.getAdmins);

/**
 * @swagger
 * /admins/{id}:
 *   get:
 *     summary: Get an Admin by ID
 *     tags: [Admins]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Admin fetched successfully
 *       404:
 *         description: Admin not found
 *       500:
 *         description: Server error
 */
router.get('/:id', adminController.getAdminById);

/**
 * @swagger
 * /admins/{id}:
 *   put:
 *     summary: Update an Admin
 *     tags: [Admins]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               login:
 *                 type: string
 *               hashed_password:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_creator:
 *                 type: boolean
 *               hashed_refresh_token:
 *                 type: string
 *     responses:
 *       200:
 *         description: Admin successfully updated
 *       404:
 *         description: Admin not found
 *       500:
 *         description: Server error
 */
router.put('/:id', adminController.updateAdmin);

/**
 * @swagger
 * /admins/{id}:
 *   delete:
 *     summary: Delete an Admin
 *     tags: [Admins]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Admin successfully deleted
 *       404:
 *         description: Admin not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', adminController.deleteAdmin);

module.exports = router;
