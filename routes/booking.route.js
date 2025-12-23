const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/booking.controller');

/**
 * @swagger
 * tags:
 *   name: Bookings
 *   description: CRUD operations for Bookings
 */
/**
 * @swagger
 * /bookings:
 *   post:
 *     summary: Create a new Booking
 *     tags: [Bookings]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cart_id
 *               - payment_method_id
 *               - delivery_method_id
 *               - status_id
 *             properties:
 *               cart_id:
 *                 type: integer
 *                 example: 1
 *               finished:
 *                 type: boolean
 *                 example: false
 *               payment_method_id:
 *                 type: integer
 *                 example: 1
 *               delivery_method_id:
 *                 type: integer
 *                 example: 2
 *               discount_coupon_id:
 *                 type: integer
 *                 example: 3
 *               status_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Booking successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 * 
 */
router.post('/', bookingController.createBooking);

/**
 * @swagger
 * /bookings:
 *   get:
 *     summary: Get all Bookings
 *     tags: [Bookings]
 *     responses:
 *       200:
 *         description: List of bookings fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', bookingController.getBookings);

/**
 * @swagger
 * /bookings/{id}:
 *   get:
 *     summary: Get a Booking by ID
 *     tags: [Bookings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Booking ID
 *     responses:
 *       200:
 *         description: Booking fetched successfully
 *       404:
 *         description: Booking not found
 *       500:
 *         description: Server error
 */
router.get('/:id', bookingController.getBookingById);

/**
 * @swagger
 * /bookings/{id}:
 *   put:
 *     summary: Update a Booking
 *     tags: [Bookings]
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
 *               cart_id:
 *                 type: integer
 *               finished:
 *                 type: boolean
 *               payment_method_id:
 *                 type: integer
 *               delivery_method_id:
 *                 type: integer
 *               discount_coupon_id:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Booking successfully updated
 *       404:
 *         description: Booking not found
 *       500:
 *         description: Server error
 */
router.put('/:id', bookingController.updateBooking);

/**
 * @swagger
 * /bookings/{id}:
 *   delete:
 *     summary: Delete a Booking
 *     tags: [Bookings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Booking successfully deleted
 *       404:
 *         description: Booking not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', bookingController.deleteBooking);

module.exports = router;
