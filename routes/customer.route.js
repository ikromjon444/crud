const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customer.controller');

/**
 * @swagger
 * tags:
 *   name: Customers
 *   description: CRUD operations for Customers
 */

/**
 * @swagger
 * /customers:
 *   post:
 *     summary: Create a new Customer
 *     tags: [Customers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - first_name
 *               - last_name
 *               - phone
 *               - email
 *               - password
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: ikromjon
 *               last_name:
 *                 type: string
 *                 example: rustamov
 *               phone:
 *                 type: string
 *                 example: "+998901234567"
 *               email:
 *                 type: string
 *                 example: "john@example.com"
 *               password:
 *                 type: string
 *                 example: "wf68avr3sre6t813s6ef1"
 *               birth_date:
 *                 type: string
 *                 format: date
 *                 example: "1990-05-20"
 *               gender:
 *                 type: string
 *                 enum: [male, female, other]
 *               lang_id:
 *                 type: integer
 *                 example: 1
 *               hashed_refresh_token:
 *                 type: string
 *                 example: "wf68avr3sre6t813s6ef1"
 *     responses:
 *       201:
 *         description: Customer successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', customerController.createCustomer);

/**
 * @swagger
 * /customers:
 *   get:
 *     summary: Get all Customers
 *     tags: [Customers]
 *     responses:
 *       200:
 *         description: List of customers fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', customerController.getCustomers);

/**
 * @swagger
 * /customers/{id}:
 *   get:
 *     summary: Get a Customer by ID
 *     tags: [Customers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Customer ID
 *     responses:
 *       200:
 *         description: Customer fetched successfully
 *       404:
 *         description: Customer not found
 *       500:
 *         description: Server error
 */
router.get('/:id', customerController.getCustomerById);

/**
 * @swagger
 * /customers/{id}:
 *   put:
 *     summary: Update a Customer
 *     tags: [Customers]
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
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               phone:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               birth_date:
 *                 type: string
 *                 format: date
 *               gender:
 *                 type: string
 *                 enum: [male, female, other]
 *               lang_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Customer successfully updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Customer not found
 *       500:
 *         description: Server error
 */
router.put('/:id', customerController.updateCustomer);

/**
 * @swagger
 * /customers/{id}:
 *   delete:
 *     summary: Delete a Customer
 *     tags: [Customers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Customer successfully deleted
 *       404:
 *         description: Customer not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', customerController.deleteCustomer);

module.exports = router;
