const express = require('express');
const router = express.Router();
const districtController = require('../controllers/district.controller');

/**
 * @swagger
 * tags:
 *   name: Districts
 *   description: CRUD operations for Districts
 */

/**
 * @swagger
 * /districts:
 *   post:
 *     summary: Create a new District
 *     tags: [Districts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - region_id
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Tashkent City"
 *               region_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: District successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', districtController.createDistrict);

/**
 * @swagger
 * /districts:
 *   get:
 *     summary: Get all Districts
 *     tags: [Districts]
 *     responses:
 *       200:
 *         description: List of districts fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', districtController.getDistricts);

/**
 * @swagger
 * /districts/{id}:
 *   get:
 *     summary: Get a District by ID
 *     tags: [Districts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: District ID
 *     responses:
 *       200:
 *         description: District fetched successfully
 *       404:
 *         description: District not found
 *       500:
 *         description: Server error
 */
router.get('/:id', districtController.getDistrictById);

/**
 * @swagger
 * /districts/{id}:
 *   put:
 *     summary: Update a District
 *     tags: [Districts]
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
 *               region_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: District successfully updated
 *       404:
 *         description: District not found
 *       500:
 *         description: Server error
 */
router.put('/:id', districtController.updateDistrict);

/**
 * @swagger
 * /districts/{id}:
 *   delete:
 *     summary: Delete a District
 *     tags: [Districts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: District successfully deleted
 *       404:
 *         description: District not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', districtController.deleteDistrict);

module.exports = router;
