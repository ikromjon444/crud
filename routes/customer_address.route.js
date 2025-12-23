const express = require('express');
const router = express.Router();
const customerAddressController = require('../controllers/customer_address.controller');

/**
 * @swagger
 * tags:
 *   name: CustomerAddresses
 *   description: CRUD operations for CustomerAddresses
 */

/**
 * @swagger
 * /customer-addresses:
 *   post:
 *     summary: Create a new CustomerAddress
 *     tags: [CustomerAddresses]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - customer_id
 *               - name
 *             properties:
 *               customer_id:
 *                 type: integer
 *                 example: 2
 *               name:
 *                 type: string
 *                 example: "Home"
 *               region_id:
 *                 type: integer
 *               district_id:
 *                 type: integer
 *               street:
 *                 type: string
 *               house:
 *                 type: string
 *               flat:
 *                 type: string
 *               location:
 *                 type: string
 *               post_index:
 *                 type: string
 *               info:
 *                 type: string
 *     responses:
 *       201:
 *         description: CustomerAddress successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', customerAddressController.createCustomerAddress);

/**
 * @swagger
 * /customer-addresses:
 *   get:
 *     summary: Get all CustomerAddresses
 *     tags: [CustomerAddresses]
 *     responses:
 *       200:
 *         description: List of addresses fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', customerAddressController.getCustomerAddresses);

/**
 * @swagger
 * /customer-addresses/{id}:
 *   get:
 *     summary: Get a CustomerAddress by ID
 *     tags: [CustomerAddresses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: CustomerAddress fetched successfully
 *       404:
 *         description: CustomerAddress not found
 *       500:
 *         description: Server error
 */
router.get('/:id', customerAddressController.getCustomerAddressById);

/**
 * @swagger
 * /customer-addresses/{id}:
 *   put:
 *     summary: Update a CustomerAddress
 *     tags: [CustomerAddresses]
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
 *               region_id:
 *                 type: integer
 *               district_id:
 *                 type: integer
 *               street:
 *                 type: string
 *               house:
 *                 type: string
 *               flat:
 *                 type: string
 *               location:
 *                 type: string
 *               post_index:
 *                 type: string
 *               info:
 *                 type: string
 *     responses:
 *       200:
 *         description: CustomerAddress successfully updated
 *       404:
 *         description: CustomerAddress not found
 *       500:
 *         description: Server error
 */
router.put('/:id', customerAddressController.updateCustomerAddress);

/**
 * @swagger
 * /customer-addresses/{id}:
 *   delete:
 *     summary: Delete a CustomerAddress
 *     tags: [CustomerAddresses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: CustomerAddress successfully deleted
 *       404:
 *         description: CustomerAddress not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', customerAddressController.deleteCustomerAddress);

module.exports = router;
