const express = require('express');
const router = express.Router();
const paymentMethodController = require('../controllers/payment_method.controller');

/**
 * @swagger
 * tags:
 *   name: PaymentMethods
 *   description: CRUD operations for PaymentMethods
 */

/**
 * @swagger
 * /payment-methods:
 *   post:
 *     summary: Create a new PaymentMethod
 *     tags: [PaymentMethods]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Credit Card"
 *     responses:
 *       201:
 *         description: PaymentMethod successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', paymentMethodController.createPaymentMethod);

/**
 * @swagger
 * /payment-methods:
 *   get:
 *     summary: Get all PaymentMethods
 *     tags: [PaymentMethods]
 *     responses:
 *       200:
 *         description: List of payment methods fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', paymentMethodController.getPaymentMethods);

/**
 * @swagger
 * /payment-methods/{id}:
 *   get:
 *     summary: Get a PaymentMethod by ID
 *     tags: [PaymentMethods]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: PaymentMethod ID
 *     responses:
 *       200:
 *         description: PaymentMethod fetched successfully
 *       404:
 *         description: PaymentMethod not found
 *       500:
 *         description: Server error
 */
router.get('/:id', paymentMethodController.getPaymentMethodById);

/**
 * @swagger
 * /payment-methods/{id}:
 *   put:
 *     summary: Update a PaymentMethod
 *     tags: [PaymentMethods]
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
 *                 example: "Updated Payment Method"
 *     responses:
 *       200:
 *         description: PaymentMethod successfully updated
 *       404:
 *         description: PaymentMethod not found
 *       500:
 *         description: Server error
 */
router.put('/:id', paymentMethodController.updatePaymentMethod);

/**
 * @swagger
 * /payment-methods/{id}:
 *   delete:
 *     summary: Delete a PaymentMethod
 *     tags: [PaymentMethods]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: PaymentMethod successfully deleted
 *       404:
 *         description: PaymentMethod not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', paymentMethodController.deletePaymentMethod);

module.exports = router;
