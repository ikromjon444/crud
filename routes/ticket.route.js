const express = require('express');
const router = express.Router();
const ticketsController = require('../controllers/ticket.controller');

/**
 * @swagger
 * tags:
 *   name: Tickets
 *   description: CRUD operations for Tickets
 */

/**
 * @swagger
 * /tickets:
 *   post:
 *     summary: Create a new Ticket
 *     tags: [Tickets]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - event_id
 *               - seat_id
 *               - price
 *               - service_fee
 *               - status_id
 *               - ticket_type
 *             properties:
 *               event_id:
 *                 type: integer
 *                 example: 1
 *               seat_id:
 *                 type: integer
 *                 example: 25
 *               price:
 *                 type: integer
 *                 example: 150000
 *               service_fee:
 *                 type: integer
 *                 example: 10000
 *               status_id:
 *                 type: integer
 *                 example: 1
 *                 description: >
 *                   Ticket status identifier
 *                   (1 = available, 2 = sold, 3 = reserved)
 *               ticket_type:
 *                 type: string
 *                 example: standard
 *     responses:
 *       201:
 *         description: Ticket successfully created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 10
 *                 event_id:
 *                   type: integer
 *                   example: 1
 *                 seat_id:
 *                   type: integer
 *                   example: 25
 *                 price:
 *                   type: integer
 *                   example: 150000
 *                 service_fee:
 *                   type: integer
 *                   example: 10000
 *                 status_id:
 *                   type: integer
 *                   example: 1
 *                 ticket_type:
 *                   type: string
 *                   example: standard
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */

router.post('/', ticketsController.createTicket);

/**
 * @swagger
 * /tickets:
 *   get:
 *     summary: Get all Tickets
 *     tags: [Tickets]
 *     responses:
 *       200:
 *         description: List of tickets fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', ticketsController.getTicket);

/**
 * @swagger
 * /tickets/{id}:
 *   get:
 *     summary: Get a Tickets by ID
 *     tags: [Tickets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Ticket ID
 *     responses:
 *       200:
 *         description: Ticket fetched successfully
 *       404:
 *         description: Ticket not found
 *       500:
 *         description: Server error
 */
router.get('/:id', ticketsController.getTicketById);

/**
 * @swagger
 * /tickets/{id}:
 *   put:
 *     summary: Update a Ticket
 *     tags: [Tickets]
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
 *                 example: SUV
 *     responses:
 *       200:
 *         description: Ticket successfully updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Ticket not found
 *       500:
 *         description: Server error
 */
router.put('/:id', ticketsController.updateTicket);

/**
 * @swagger
 * /tickets/{id}:
 *   delete:
 *     summary: Delete a Ticket
 *     tags: [Tickets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Ticket successfully deleted
 *       404:
 *         description: Ticket not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', ticketsController.deleteTicket);

module.exports = router;
