const express = require('express');
const router = express.Router();
const langController = require('../controllers/lang.controller');

/**
 * @swagger
 * tags:
 *   name: Langs
 *   description: CRUD operations for Langs
 */

/**
 * @swagger
 * /langs:
 *   post:
 *     summary: Create a new Lang
 *     tags: [Langs]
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
 *                 example: "English"
 *     responses:
 *       201:
 *         description: Lang successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', langController.createLang);

/**
 * @swagger
 * /langs:
 *   get:
 *     summary: Get all Langs
 *     tags: [Langs]
 *     responses:
 *       200:
 *         description: List of langs fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', langController.getLangs);

/**
 * @swagger
 * /langs/{id}:
 *   get:
 *     summary: Get a Lang by ID
 *     tags: [Langs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Lang ID
 *     responses:
 *       200:
 *         description: Lang fetched successfully
 *       404:
 *         description: Lang not found
 *       500:
 *         description: Server error
 */
router.get('/:id', langController.getLangById);

/**
 * @swagger
 * /langs/{id}:
 *   put:
 *     summary: Update a Lang
 *     tags: [Langs]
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
 *                 example: "French"
 *     responses:
 *       200:
 *         description: Lang successfully updated
 *       404:
 *         description: Lang not found
 *       500:
 *         description: Server error
 */
router.put('/:id', langController.updateLang);

/**
 * @swagger
 * /langs/{id}:
 *   delete:
 *     summary: Delete a Lang
 *     tags: [Langs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lang successfully deleted
 *       404:
 *         description: Lang not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', langController.deleteLang);

module.exports = router;
