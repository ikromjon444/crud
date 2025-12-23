const express = require('express');
const router = express.Router();
const eventController = require('../controllers/event.controller');

/**
 * @swagger
 * tags:
 *   name: Events
 *   description: CRUD operations for Events
 */

/**
 * @swagger
 * /events:
 *   post:
 *     summary: Create a new Event
 *     tags: [Events]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - start_date
 *               - start_time
 *               - finish_date
 *               - finish_time
 *               - event_type_id
 *               - human_category_id
 *               - venue_id
 *               - lang_id
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Music Concert"
 *               photo:
 *                 type: string
 *                 example: "http://example.com/photo.jpg"
 *               start_date:
 *                 type: string
 *                 format: date
 *                 example: "2025-12-25"
 *               start_time:
 *                 type: string
 *                 format: time
 *                 example: "18:00:00"
 *               finish_date:
 *                 type: string
 *                 format: date
 *                 example: "2025-12-25"
 *               finish_time:
 *                 type: string
 *                 format: time
 *                 example: "22:00:00"
 *               event_type_id:
 *                 type: integer
 *                 example: 1
 *               human_category_id:
 *                 type: integer
 *                 example: 2
 *               venue_id:
 *                 type: integer
 *                 example: 3
 *               lang_id:
 *                 type: integer
 *                 example: 1
 *               release_date:
 *                 type: string
 *                 format: date
 *                 example: "2025-12-01"
 *     responses:
 *       201:
 *         description: Event successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', eventController.createEvent);

/**
 * @swagger
 * /events:
 *   get:
 *     summary: Get all Events
 *     tags: [Events]
 *     responses:
 *       200:
 *         description: List of events fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', eventController.getEvents);

/**
 * @swagger
 * /events/{id}:
 *   get:
 *     summary: Get an Event by ID
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Event ID
 *     responses:
 *       200:
 *         description: Event fetched successfully
 *       404:
 *         description: Event not found
 *       500:
 *         description: Server error
 */
router.get('/:id', eventController.getEventById);

/**
 * @swagger
 * /events/{id}:
 *   put:
 *     summary: Update an Event
 *     tags: [Events]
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
 *               photo:
 *                 type: string
 *               start_date:
 *                 type: string
 *                 format: date
 *               start_time:
 *                 type: string
 *                 format: time
 *               finish_date:
 *                 type: string
 *                 format: date
 *               finish_time:
 *                 type: string
 *                 format: time
 *               event_type_id:
 *                 type: integer
 *               human_category_id:
 *                 type: integer
 *               venue_id:
 *                 type: integer
 *               lang_id:
 *                 type: integer
 *               release_date:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Event successfully updated
 *       404:
 *         description: Event not found
 *       500:
 *         description: Server error
 */
router.put('/:id', eventController.updateEvent);

/**
 * @swagger
 * /events/{id}:
 *   delete:
 *     summary: Delete an Event
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Event successfully deleted
 *       404:
 *         description: Event not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', eventController.deleteEvent);

module.exports = router;
