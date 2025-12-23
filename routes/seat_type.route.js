const express = require('express');
const router = express.Router();
const seatTypeController = require('../controllers/seat_type.controller');

/**
 * @swagger
 * tags:
 *   name: SeatTypes
 *   description: CRUD operations for SeatTypes
 */

/**
 * @swagger
 * /seat-types:
 *   post:
 *     summary: Create a new SeatType
 *     tags: [SeatTypes]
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
 *                 example: VIP
 *     responses:
 *       201:
 *         description: SeatType successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', seatTypeController.createSeatType);

/**
 * @swagger
 * /seat-types:
 *   get:
 *     summary: Get all SeatTypes
 *     tags: [SeatTypes]
 *     responses:
 *       200:
 *         description: List of seat types fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', seatTypeController.getSeatTypes);

/**
 * @swagger
 * /seat-types/{id}:
 *   get:
 *     summary: Get a SeatType by ID
 *     tags: [SeatTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: SeatType ID
 *     responses:
 *       200:
 *         description: SeatType fetched successfully
 *       404:
 *         description: SeatType not found
 *       500:
 *         description: Server error
 */
router.get('/:id', seatTypeController.getSeatTypeById);

/**
 * @swagger
 * /seat-types/{id}:
 *   put:
 *     summary: Update a SeatType
 *     tags: [SeatTypes]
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
 *                 example: Regular
 *     responses:
 *       200:
 *         description: SeatType successfully updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: SeatType not found
 *       500:
 *         description: Server error
 */
router.put('/:id', seatTypeController.updateSeatType);

/**
 * @swagger
 * /seat-types/{id}:
 *   delete:
 *     summary: Delete a SeatType
 *     tags: [SeatTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: SeatType successfully deleted
 *       404:
 *         description: SeatType not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', seatTypeController.deleteSeatType);

module.exports = router;
