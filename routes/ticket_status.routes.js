const express = require('express');
const router = express.Router();
const ticketStatusController = require('../controllers/ticket_status.controller');

/**
 * @swagger
 * tags:
 *   name: TicketStatuses
 *   description: CRUD operations for TicketStatuses
 */

/**
 * @swagger
 * /ticket-statuses:
 *   post:
 *     summary: Create a new TicketStatus
 *     tags: [TicketStatuses]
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
 *                 example: "Pending"
 *     responses:
 *       201:
 *         description: TicketStatus successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', ticketStatusController.createTicketStatus);

/**
 * @swagger
 * /ticket-statuses:
 *   get:
 *     summary: Get all TicketStatuses
 *     tags: [TicketStatuses]
 *     responses:
 *       200:
 *         description: List of ticket statuses fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', ticketStatusController.getTicketStatuses);

/**
 * @swagger
 * /ticket-statuses/{id}:
 *   get:
 *     summary: Get a TicketStatus by ID
 *     tags: [TicketStatuses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: TicketStatus ID
 *     responses:
 *       200:
 *         description: TicketStatus fetched successfully
 *       404:
 *         description: TicketStatus not found
 *       500:
 *         description: Server error
 */
router.get('/:id', ticketStatusController.getTicketStatusById);

/**
 * @swagger
 * /ticket-statuses/{id}:
 *   put:
 *     summary: Update a TicketStatus
 *     tags: [TicketStatuses]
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
 *                 example: "Confirmed"
 *     responses:
 *       200:
 *         description: TicketStatus successfully updated
 *       404:
 *         description: TicketStatus not found
 *       500:
 *         description: Server error
 */
router.put('/:id', ticketStatusController.updateTicketStatus);

/**
 * @swagger
 * /ticket-statuses/{id}:
 *   delete:
 *     summary: Delete a TicketStatus
 *     tags: [TicketStatuses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: TicketStatus successfully deleted
 *       404:
 *         description: TicketStatus not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', ticketStatusController.deleteTicketStatus);

module.exports = router;
