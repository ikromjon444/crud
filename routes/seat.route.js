const express = require('express');
const router = express.Router();
const seatsController = require('../controllers/seat.controller');

/**
 * @swagger
 * tags:
 *   name: Seats
 *   description: CRUD operations for Seats
 */

/**
 * @swagger
 * /seats:
 *   post:
 *     summary: Create a new Seat
 *     tags: [Seats]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - sector
 *               - row_number
 *               - number
 *               - venue_id
 *               - seat_type_id
 *               - location_in_schema
 *             properties:
 *               sector:
 *                 type: integer
 *                 example: 1
 *               row_number:
 *                 type: integer
 *                 example: 5
 *               number:
 *                 type: integer
 *                 example: 12
 *               venueId:
 *                 type: integer
 *                 example: 3
 *               seat_type_id:
 *                 type: integer
 *                 example: 2
 *               location_in_schema:
 *                 type: string
 *                 example: "A5"
 *     responses:
 *       201:
 *         description: Seat successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', seatsController.createSeat);

/**
 * @swagger
 * /seats:
 *   get:
 *     summary: Get all Seats
 *     tags: [Seats]
 *     responses:
 *       200:
 *         description: List of seats fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', seatsController.getSeats);

/**
 * @swagger
 * /seats/{id}:
 *   get:
 *     summary: Get a Seat by ID
 *     tags: [Seats]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Seat ID
 *     responses:
 *       200:
 *         description: Seat fetched successfully
 *       404:
 *         description: Seat not found
 *       500:
 *         description: Server error
 */
router.get('/:id', seatsController.getSeatById);

/**
 * @swagger
 * /seats/{id}:
 *   put:
 *     summary: Update a Seat
 *     tags: [Seats]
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
 *               sector:
 *                 type: integer
 *               row_number:
 *                 type: integer
 *               number:
 *                 type: integer
 *               venue_id:
 *                 type: integer
 *               seat_type_id:
 *                 type: integer
 *               location_in_schema:
 *                 type: string
 *     responses:
 *       200:
 *         description: Seat successfully updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Seat not found
 *       500:
 *         description: Server error
 */
router.put('/:id', seatsController.updateSeat);

/**
 * @swagger
 * /seats/{id}:
 *   delete:
 *     summary: Delete a Seat
 *     tags: [Seats]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Seat successfully deleted
 *       404:
 *         description: Seat not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', seatsController.deleteSeat);

module.exports = router;
