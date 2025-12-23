const express = require('express');
const router = express.Router();
const venueController = require('../controllers/venue.controller');

/**
 * @swagger
 * tags:
 *   name: Venues
 *   description: CRUD operations for Venues
 */

/**
 * @swagger
 * /venues:
 *   post:
 *     summary: Create a new Venue
 *     tags: [Venues]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - address
 *               - location
 *               - site
 *               - phone
 *               - schema
 *               - regionId
 *               - districtId
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Humo Arena"
 *               address:
 *                 type: string
 *                 example: "Toshkent shahri, Yunusobod tumani"
 *               location:
 *                 type: string
 *                 example: "41.2995,69.2401"
 *               site:
 *                 type: string
 *                 example: "https://humoarena.uz"
 *               phone:
 *                 type: string
 *                 example: "+998901234567"
 *               schema:
 *                 type: string
 *                 example: "humo_arena_schema.png"
 *               region_id:
 *                 type: integer
 *                 example: 1
 *               district_id:
 *                 type: integer
 *                 example: 5
 *     responses:
 *       201:
 *         description: Venue successfully created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 name:
 *                   type: string
 *                   example: "Humo Arena"
 *                 address:
 *                   type: string
 *                   example: "Toshkent shahri, Yunusobod tumani"
 *                 location:
 *                   type: string
 *                   example: "41.2995,69.2401"
 *                 site:
 *                   type: string
 *                   example: "https://humoarena.uz"
 *                 phone:
 *                   type: string
 *                   example: "+998901234567"
 *                 schema:
 *                   type: string
 *                   example: "humo_arena_schema.png"
 *                 regionId:
 *                   type: integer
 *                   example: 1
 *                 districtId:
 *                   type: integer
 *                   example: 5
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', venueController.createVenue);


/**
 * @swagger
 * /venues:
 *   get:
 *     summary: Get all Venues
 *     tags: [Venues]
 *     responses:
 *       200:
 *         description: Venues fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', venueController.getVenues);

/**
 * @swagger
 * /venues/{id}:
 *   get:
 *     summary: Get a Venue by ID
 *     tags: [Venues]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Venue ID
 *     responses:
 *       200:
 *         description: Venue fetched successfully
 *       404:
 *         description: Venue not found
 *       500:
 *         description: Server error
 */
router.get('/:id', venueController.getVenueById);

/**
 * @swagger
 * /venues/{id}:
 *   put:
 *     summary: Update a Venue
 *     tags: [Venues]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Venue ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Updated Stadium Name"
 *               address:
 *                 type: string
 *                 example: "456 New Address, City"
 *               capacity:
 *                 type: integer
 *                 example: 55000
 *     responses:
 *       200:
 *         description: Venue successfully updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Venue not found
 *       500:
 *         description: Server error
 */
router.put('/:id', venueController.updateVenue);

/**
 * @swagger
 * /venues/{id}:
 *   delete:
 *     summary: Delete a Venue
 *     tags: [Venues]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Venue ID
 *     responses:
 *       200:
 *         description: Venue successfully deleted
 *       404:
 *         description: Venue not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', venueController.deleteVenue);

module.exports = router;
