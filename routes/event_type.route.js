const express = require('express');
const router = express.Router();
const eventTypeController = require('../controllers/event_type.controller');

/**
 * @swagger
 * tags:
 *   name: EventTypes
 *   description: CRUD operations for EventTypes
 */

/**
 * @swagger
 * /event-types:
 *   post:
 *     summary: Create a new EventType
 *     tags: [EventTypes]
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
 *                 example: "Concert"
 *               parent_event_type_id:
 *                 type: integer
 *                 example: null
 *     responses:
 *       201:
 *         description: EventType successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', eventTypeController.createEventType);

/**
 * @swagger
 * /event-types:
 *   get:
 *     summary: Get all EventTypes
 *     tags: [EventTypes]
 *     responses:
 *       200:
 *         description: List of event types fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', eventTypeController.getEventTypes);

/**
 * @swagger
 * /event-types/{id}:
 *   get:
 *     summary: Get an EventType by ID
 *     tags: [EventTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: EventType ID
 *     responses:
 *       200:
 *         description: EventType fetched successfully
 *       404:
 *         description: EventType not found
 *       500:
 *         description: Server error
 */
router.get('/:id', eventTypeController.getEventTypeById);

/**
 * @swagger
 * /event-types/{id}:
 *   put:
 *     summary: Update an EventType
 *     tags: [EventTypes]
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
 *               parent_event_type_id:
 *                 type: integer
 *                 example: null
 *     responses:
 *       200:
 *         description: EventType successfully updated
 *       404:
 *         description: EventType not found
 *       500:
 *         description: Server error
 */
router.put('/:id', eventTypeController.updateEventType);

/**
 * @swagger
 * /event-types/{id}:
 *   delete:
 *     summary: Delete an EventType
 *     tags: [EventTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: EventType successfully deleted
 *       404:
 *         description: EventType not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', eventTypeController.deleteEventType);

module.exports = router;
