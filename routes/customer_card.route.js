const express = require('express');
const router = express.Router();
const customerCardController = require('../controllers/customer_card.controller');

/**
 * @swagger
 * tags:
 *   name: CustomerCards
 *   description: CRUD operations for CustomerCards
 */

/**
 * @swagger
 * /customer-cards:
 *   post:
 *     summary: Create a new CustomerCard
 *     tags: [CustomerCards]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - customer_id
 *               - name
 *               - number
 *               - year
 *               - month
 *             properties:
 *               customer_id:
 *                 type: integer
 *                 example: 1
 *               name:
 *                 type: string
 *                 example: "Visa Gold"
 *               phone:
 *                 type: string
 *                 example: "+998901234567"
 *               number:
 *                 type: string
 *                 example: "1234-5678-9012-3456"
 *               year:
 *                 type: integer
 *                 example: 2026
 *               month:
 *                 type: integer
 *                 example: 12
 *               is_active:
 *                 type: boolean
 *                 example: true
 *               is_main:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       201:
 *         description: CustomerCard successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', customerCardController.createCustomerCard);

/**
 * @swagger
 * /customer-cards:
 *   get:
 *     summary: Get all CustomerCards
 *     tags: [CustomerCards]
 *     responses:
 *       200:
 *         description: List of customer cards fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', customerCardController.getCustomerCards);

/**
 * @swagger
 * /customer-cards/{id}:
 *   get:
 *     summary: Get a CustomerCard by ID
 *     tags: [CustomerCards]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: CustomerCard fetched successfully
 *       404:
 *         description: CustomerCard not found
 *       500:
 *         description: Server error
 */
router.get('/:id', customerCardController.getCustomerCardById);

/**
 * @swagger
 * /customer-cards/{id}:
 *   put:
 *     summary: Update a CustomerCard
 *     tags: [CustomerCards]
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
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               number:
 *                 type: string
 *               year:
 *                 type: integer
 *               month:
 *                 type: integer
 *               is_active:
 *                 type: boolean
 *               is_main:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: CustomerCard successfully updated
 *       404:
 *         description: CustomerCard not found
 *       500:
 *         description: Server error
 */
router.put('/:id', customerCardController.updateCustomerCard);

/**
 * @swagger
 * /customer-cards/{id}:
 *   delete:
 *     summary: Delete a CustomerCard
 *     tags: [CustomerCards]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: CustomerCard successfully deleted
 *       404:
 *         description: CustomerCard not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', customerCardController.deleteCustomerCard);

module.exports = router;
