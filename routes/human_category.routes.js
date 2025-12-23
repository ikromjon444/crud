const express = require('express');
const router = express.Router();
const humanCategoryController = require('../controllers/human_category.controller');

/**
 * @swagger
 * tags:
 *   name: HumanCategories
 *   description: CRUD operations for HumanCategories
 */

/**
 * @swagger
 * /human-categories:
 *   post:
 *     summary: Create a new HumanCategory
 *     tags: [HumanCategories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - start_age
 *               - finish_age
 *               - gender
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Adult"
 *               start_age:
 *                 type: integer
 *                 example: 18
 *               finish_age:
 *                 type: integer
 *                 example: 65
 *               gender:
 *                 type: string
 *                 enum: [male, female, other]
 *                 example: "male"
 *     responses:
 *       201:
 *         description: HumanCategory successfully created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', humanCategoryController.createHumanCategory);

/**
 * @swagger
 * /human-categories:
 *   get:
 *     summary: Get all HumanCategories
 *     tags: [HumanCategories]
 *     responses:
 *       200:
 *         description: List of human categories fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/', humanCategoryController.getHumanCategories);

/**
 * @swagger
 * /human-categories/{id}:
 *   get:
 *     summary: Get a HumanCategory by ID
 *     tags: [HumanCategories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: HumanCategory ID
 *     responses:
 *       200:
 *         description: HumanCategory fetched successfully
 *       404:
 *         description: HumanCategory not found
 *       500:
 *         description: Server error
 */
router.get('/:id', humanCategoryController.getHumanCategoryById);

/**
 * @swagger
 * /human-categories/{id}:
 *   put:
 *     summary: Update a HumanCategory
 *     tags: [HumanCategories]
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
 *               start_age:
 *                 type: integer
 *               finish_age:
 *                 type: integer
 *               gender:
 *                 type: string
 *                 enum: [male, female, other]
 *     responses:
 *       200:
 *         description: HumanCategory successfully updated
 *       404:
 *         description: HumanCategory not found
 *       500:
 *         description: Server error
 */
router.put('/:id', humanCategoryController.updateHumanCategory);

/**
 * @swagger
 * /human-categories/{id}:
 *   delete:
 *     summary: Delete a HumanCategory
 *     tags: [HumanCategories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: HumanCategory successfully deleted
 *       404:
 *         description: HumanCategory not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', humanCategoryController.deleteHumanCategory);

module.exports = router;
