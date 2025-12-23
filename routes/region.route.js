const express = require('express');
const router = express.Router();
const regionController = require('../controllers/region.controller');

/**
 * @swagger
 * tags:
 *   name: Regions
 *   description: CRUD operations for Regions
 */

/**
 * @swagger
 * /regions:
 *   post:
 *     summary: Create a new Region
 *     tags: [Regions]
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
 *                 example: "Tashkent"
 *     responses:
 *       201:
 *         description: Region successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', regionController.createRegion);

/**
 * @swagger
 * /regions:
 *   get:
 *     summary: Get all Regions
 *     tags: [Regions]
 *     responses:
 *       200:
 *         description: List of regions fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', regionController.getRegions);

/**
 * @swagger
 * /regions/{id}:
 *   get:
 *     summary: Get a Region by ID
 *     tags: [Regions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Region fetched successfully
 *       404:
 *         description: Region not found
 *       500:
 *         description: Server error
 */
router.get('/:id', regionController.getRegionById);

/**
 * @swagger
 * /regions/{id}:
 *   put:
 *     summary: Update a Region
 *     tags: [Regions]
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
 *     responses:
 *       200:
 *         description: Region successfully updated
 *       404:
 *         description: Region not found
 *       500:
 *         description: Server error
 */
router.put('/:id', regionController.updateRegion);

/**
 * @swagger
 * /regions/{id}:
 *   delete:
 *     summary: Delete a Region
 *     tags: [Regions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Region successfully deleted
 *       404:
 *         description: Region not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', regionController.deleteRegion);

module.exports = router;
