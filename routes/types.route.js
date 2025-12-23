const express = require('express');
const router = express.Router();
const typesController = require('../controllers/types.controller');

/**
 * @swagger
 * tags:
 *   name: Types
 *   description: CRUD operations for Types
 */

/**
 * @swagger
 * /types:
 *   post:
 *     summary: Create a new Type
 *     tags: [Types]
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
 *                 example: Sedan
 *     responses:
 *       201:
 *         description: Type successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', typesController.createType);

/**
 * @swagger
 * /types:
 *   get:
 *     summary: Get all Types
 *     tags: [Types]
 *     responses:
 *       200:
 *         description: List of types fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', typesController.getTypes);

/**
 * @swagger
 * /types/{id}:
 *   get:
 *     summary: Get a Type by ID
 *     tags: [Types]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Type ID
 *     responses:
 *       200:
 *         description: Type fetched successfully
 *       404:
 *         description: Type not found
 *       500:
 *         description: Server error
 */
router.get('/:id', typesController.getTypeById);

/**
 * @swagger
 * /types/{id}:
 *   put:
 *     summary: Update a Type
 *     tags: [Types]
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
 *         description: Type successfully updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Type not found
 *       500:
 *         description: Server error
 */
router.put('/:id', typesController.updateType);

/**
 * @swagger
 * /types/{id}:
 *   delete:
 *     summary: Delete a Type
 *     tags: [Types]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Type successfully deleted
 *       404:
 *         description: Type not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', typesController.deleteType);

module.exports = router;
