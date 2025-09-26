const { Router } = require("express");
const HumanCategory = Router();
const HumanCategoryControllers = require("../controllers/14humanCategory.controllers");

/**
 * @swagger
 * tags:
 *   name: HumanCategory
 *   description: HumanCategory method management
 */

/**
 * @swagger
 * /HumanCategory/postHumanCategory:
 *   post:
 *     tags: [HumanCategory]
 *     summary: Create a new HumanCategory method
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
 *     responses:
 *       "201":
 *         description: HumanCategory method created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
HumanCategory.post("/postHumanCategory", HumanCategoryControllers.createHumanCategory);

/**
 * @swagger
 * /HumanCategory/getHumanCategory:
 *   get:
 *     tags: [HumanCategory]
 *     summary: Get all HumanCategory methods
 *     responses:
 *       "200":
 *         description: List of HumanCategory methods
 *       "500":
 *         description: Server error
 */
HumanCategory.get("/getHumanCategory", HumanCategoryControllers.getHumanCategorys);

/**
 * @swagger
 * /HumanCategory/HumanCategorybyid/{id}:
 *   get:
 *     tags: [HumanCategory]
 *     summary: Get HumanCategory method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: HumanCategory method ID
 *     responses:
 *       "200":
 *         description: HumanCategory method details
 *       "404":
 *         description: HumanCategory method not found
 *       "500":
 *         description: Server error
 */
HumanCategory.get("/HumanCategorybyid/:id", HumanCategoryControllers.getHumanCategoryById);

/**
 * @swagger
 * /HumanCategory/updateHumanCategory/{id}:
 *   put:
 *     tags: [HumanCategory]
 *     summary: Update HumanCategory method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: HumanCategory method ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       "200":
 *         description: HumanCategory method updated
 *       "400":
 *         description: Invalid input
 *       "404":
 *         description: HumanCategory method not found
 *       "500":
 *         description: Server error
 */
HumanCategory.put("/updateHumanCategory/:id", HumanCategoryControllers.updateHumanCategory);

/**
 * @swagger
 * /HumanCategory/deleteHumanCategory/{id}:
 *   delete:
 *     tags: [HumanCategory]
 *     summary: Delete HumanCategory method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: HumanCategory method ID
 *     responses:
 *       "204":
 *         description: HumanCategory method deleted
 *       "404":
 *         description: HumanCategory method not found
 *       "500":
 *         description: Server error
 */
HumanCategory.delete("/deleteHumanCategory/:id", HumanCategoryControllers.deleteHumanCategory);

/**
 * @swagger
 * /HumanCategory/searchHumanCategory:
 *   get:
 *     tags: [HumanCategory]
 *     summary: Search HumanCategory methods by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       "200":
 *         description: List of matching HumanCategory methods
 *       "400":
 *         description: Search query is required
 *       "500":
 *         description: Server error
 */
HumanCategory.get("/searchHumanCategory", HumanCategoryControllers.searchHumanCategorys);

module.exports = HumanCategory;
