const express = require('express');
const router = express.Router();
const cartItemController = require('../controllers/cart_item.controller');

/**
 * @swagger
 * tags:
 *   name: CartItems
 *   description: CRUD operations for CartItems
 */

/**
 * @swagger
 * /cart-items:
 *   post:
 *     summary: Create a new CartItem
 *     tags: [CartItems]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - ticket_id
 *               - cart_id
 *             properties:
 *               ticket_id:
 *                 type: integer
 *                 example: 5
 *               cart_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: CartItem successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', cartItemController.createCartItem);

/**
 * @swagger
 * /cart-items:
 *   get:
 *     summary: Get all CartItems
 *     tags: [CartItems]
 *     responses:
 *       200:
 *         description: List of cart items fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', cartItemController.getCartItems);

/**
 * @swagger
 * /cart-items/{id}:
 *   get:
 *     summary: Get a CartItem by ID
 *     tags: [CartItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: CartItem ID
 *     responses:
 *       200:
 *         description: CartItem fetched successfully
 *       404:
 *         description: CartItem not found
 *       500:
 *         description: Server error
 */
router.get('/:id', cartItemController.getCartItemById);

/**
 * @swagger
 * /cart-items/{id}:
 *   put:
 *     summary: Update a CartItem
 *     tags: [CartItems]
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
 *               ticket_id:
 *                 type: integer
 *                 example: 6
 *               cart_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       200:
 *         description: CartItem successfully updated
 *       404:
 *         description: CartItem not found
 *       500:
 *         description: Server error
 */
router.put('/:id', cartItemController.updateCartItem);

/**
 * @swagger
 * /cart-items/{id}:
 *   delete:
 *     summary: Delete a CartItem
 *     tags: [CartItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: CartItem successfully deleted
 *       404:
 *         description: CartItem not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', cartItemController.deleteCartItem);

module.exports = router;
