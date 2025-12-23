const express = require('express');
const router = express.Router();
const venuePhotoController = require('../controllers/venue_photo.controller');

/**
 * @swagger
 * tags:
 *   name: VenuePhotos
 *   description: CRUD operations for VenuePhotos
 */

/**
 * @swagger
 * /venue-photos:
 *   post:
 *     summary: Create a new VenuePhoto
 *     tags: [VenuePhotos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - venueId
 *               - url
 *             properties:
 *               venueId:
 *                 type: integer
 *                 example: 1
 *               url:
 *                 type: string
 *                 example: "https://example.com/photo1.jpg"
 *     responses:
 *       201:
 *         description: VenuePhoto successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', venuePhotoController.createVenuePhoto);

/**
 * @swagger
 * /venue-photos:
 *   get:
 *     summary: Get all VenuePhotos
 *     tags: [VenuePhotos]
 *     responses:
 *       200:
 *         description: List of venue photos fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', venuePhotoController.getVenuePhotos);

/**
 * @swagger
 * /venue-photos/{id}:
 *   get:
 *     summary: Get a VenuePhoto by ID
 *     tags: [VenuePhotos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: VenuePhoto ID
 *     responses:
 *       200:
 *         description: VenuePhoto fetched successfully
 *       404:
 *         description: VenuePhoto not found
 *       500:
 *         description: Server error
 */
router.get('/:id', venuePhotoController.getVenuePhotoById);

/**
 * @swagger
 * /venue-photos/{id}:
 *   put:
 *     summary: Update a VenuePhoto
 *     tags: [VenuePhotos]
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
 *               venueId:
 *                 type: integer
 *               url:
 *                 type: string
 *                 example: "https://example.com/photo_updated.jpg"
 *     responses:
 *       200:
 *         description: VenuePhoto successfully updated
 *       404:
 *         description: VenuePhoto not found
 *       500:
 *         description: Server error
 */
router.put('/:id', venuePhotoController.updateVenuePhoto);

/**
 * @swagger
 * /venue-photos/{id}:
 *   delete:
 *     summary: Delete a VenuePhoto
 *     tags: [VenuePhotos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: VenuePhoto successfully deleted
 *       404:
 *         description: VenuePhoto not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', venuePhotoController.deleteVenuePhoto);

module.exports = router;
