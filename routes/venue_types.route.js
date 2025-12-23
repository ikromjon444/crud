const express = require('express');
const router = express.Router();
const venueTypesController = require('../controllers/venue_types.controller');

/**
 * @swagger
 * tags:
 *   name: VenueTypes
 *   description: CRUD operations for VenueTypes
 */

/**
 * @swagger
 * /venue-types:
 *   post:
 *     summary: Create a new VenueType
 *     tags: [VenueTypes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - venueId
 *               - typeId
 *             properties:
 *               venueId:
 *                 type: integer
 *                 example: 1
 *               typesId:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: VenueType successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */

router.post('/', venueTypesController.createVenueType);

/**
 * @swagger
 * /venue-types:
 *   get:
 *     summary: Get all VenueTypes
 *     tags: [VenueTypes]
 *     responses:
 *       200:
 *         description: VenueTypes fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', venueTypesController.getVenueTypes);

/**
 * @swagger
 * /venue-types/{id}:
 *   get:
 *     summary: Get a VenueType by ID
 *     tags: [VenueTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: VenueType ID
 *     responses:
 *       200:
 *         description: VenueType fetched successfully
 *       404:
 *         description: VenueType not found
 *       500:
 *         description: Server error
 */
router.get('/:id', venueTypesController.getVenueTypeById);

/**
 * @swagger
 * /venue-types/{id}:
 *   put:
 *     summary: Update a VenueType
 *     tags: [VenueTypes]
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
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: VenueType successfully updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: VenueType not found
 *       500:
 *         description: Server error
 */
router.put('/:id', venueTypesController.updateVenueType);

/**
 * @swagger
 * /venue-types/{id}:
 *   delete:
 *     summary: Delete a VenueType
 *     tags: [VenueTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: VenueType successfully deleted
 *       404:
 *         description: VenueType not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', venueTypesController.deleteVenueType);

module.exports = router;
