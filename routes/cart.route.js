const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cart.controller');

/**
 * @swagger
 * tags:
 *   name: Carts
 *   description: CRUD operations for Carts
 */

/**
 * @swagger
 * /carts:
 *   post:
 *     summary: Create a new Cart
 *     tags: [Carts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - customer_id
 *               - status_id
 *             properties:
 *               customer_id:
 *                 type: integer
 *                 example: 1
 *               status_id:
 *                 type: integer
 *                 example: 2
 *               finishedAt:
 *                 type: string
 *                 format: date-time
 *                 example: "2025-12-20T12:00:00Z"
 *     responses:
 *       201:
 *         description: Cart successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', cartController.createCart);

/**
 * @swagger
 * /carts:
 *   get:
 *     summary: Get all Carts
 *     tags: [Carts]
 *     responses:
 *       200:
 *         description: List of carts fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', cartController.getCarts);

/**
 * @swagger
 * /carts/{id}:
 *   get:
 *     summary: Get a Cart by ID
 *     tags: [Carts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Cart ID
 *     responses:
 *       200:
 *         description: Cart fetched successfully
 *       404:
 *         description: Cart not found
 *       500:
 *         description: Server error
 */
router.get('/:id', cartController.getCartById);

/**
 * @swagger
 * /carts/{id}:
 *   put:
 *     summary: Update a Cart
 *     tags: [Carts]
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
 *               customer_id:
 *                 type: integer
 *                 example: 1
 *               status_id:
 *                 type: integer
 *                 example: 3
 *               finishedAt:
 *                 type: string
 *                 format: date-time
 *                 example: "2025-12-22T12:00:00Z"
 *     responses:
 *       200:
 *         description: Cart successfully updated
 *       404:
 *         description: Cart not found
 *       500:
 *         description: Server error
 */
router.put('/:id', cartController.updateCart);

/**
 * @swagger
 * /carts/{id}:
 *   delete:
 *     summary: Delete a Cart
 *     tags: [Carts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Cart successfully deleted
 *       404:
 *         description: Cart not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', cartController.deleteCart);

module.exports = router;
