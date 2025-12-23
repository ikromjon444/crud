const express = require('express');
const router = express.Router();
const deliveryMethodController = require('../controllers/delivery_method.controller');

/**
 * @swagger
 * tags:
 *   name: DeliveryMethods
 *   description: CRUD operations for DeliveryMethods
 */

/**
 * @swagger
 * /delivery-methods:
 *   post:
 *     summary: Create a new DeliveryMethod
 *     tags: [DeliveryMethods]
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
 *                 example: "Courier"
 *     responses:
 *       201:
 *         description: DeliveryMethod successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', deliveryMethodController.createDeliveryMethod);

/**
 * @swagger
 * /delivery-methods:
 *   get:
 *     summary: Get all DeliveryMethods
 *     tags: [DeliveryMethods]
 *     responses:
 *       200:
 *         description: List of delivery methods fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', deliveryMethodController.getDeliveryMethods);

/**
 * @swagger
 * /delivery-methods/{id}:
 *   get:
 *     summary: Get a DeliveryMethod by ID
 *     tags: [DeliveryMethods]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: DeliveryMethod ID
 *     responses:
 *       200:
 *         description: DeliveryMethod fetched successfully
 *       404:
 *         description: DeliveryMethod not found
 *       500:
 *         description: Server error
 */
router.get('/:id', deliveryMethodController.getDeliveryMethodById);

/**
 * @swagger
 * /delivery-methods/{id}:
 *   put:
 *     summary: Update a DeliveryMethod
 *     tags: [DeliveryMethods]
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
 *                 example: "Updated Delivery Method"
 *     responses:
 *       200:
 *         description: DeliveryMethod successfully updated
 *       404:
 *         description: DeliveryMethod not found
 *       500:
 *         description: Server error
 */
router.put('/:id', deliveryMethodController.updateDeliveryMethod);

/**
 * @swagger
 * /delivery-methods/{id}:
 *   delete:
 *     summary: Delete a DeliveryMethod
 *     tags: [DeliveryMethods]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: DeliveryMethod successfully deleted
 *       404:
 *         description: DeliveryMethod not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', deliveryMethodController.deleteDeliveryMethod);

module.exports = router;
