const { Router } = require("express");
const Types = Router();
const typesControllers = require("../controllers/23types.controllers");

/**
 * @swagger
 * tags:
 *   name: Types
 *   description: Payment method management
 */

/**
 * @swagger
 * /Types/posttypes:
 *   post:
 *     tags: [Types]
 *     summary: Create a new payment method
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
 *       "201":
 *         description: payment method created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
Types.post("/posttypes", typesControllers.createTypes);

/**
 * @swagger
 * /Types/getTypes:
 *   get:
 *     tags: [Types]
 *     summary: Get all payment methods
 *     responses:
 *       "200":
 *         description: List of payment methods
 *       "500":
 *         description: Server error
 */
Types.get("/getTypes", typesControllers.getTypess);

/**
 * @swagger
 * /Types/typesbyid/{id}:
 *   get:
 *     tags: [Types]
 *     summary: Get payment method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: payment method ID
 *     responses:
 *       "200":
 *         description: payment method details
 *       "404":
 *         description: payment method not found
 *       "500":
 *         description: Server error
 */
Types.get("/typesbyid/:id", typesControllers.getTypesById);

/**
 * @swagger
 * /Types/updatetypes/{id}:
 *   put:
 *     tags: [Types]
 *     summary: Update payment method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: payment method ID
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
 *         description: payment method updated
 *       "400":
 *         description: Invalid input
 *       "404":
 *         description: payment method not found
 *       "500":
 *         description: Server error
 */
Types.put("/updatetypes/:id", typesControllers.updateTypes);

/**
 * @swagger
 * /Types/deletetypes/{id}:
 *   delete:
 *     tags: [Types]
 *     summary: Delete payment method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: payment method ID
 *     responses:
 *       "204":
 *         description: payment method deleted
 *       "404":
 *         description: payment method not found
 *       "500":
 *         description: Server error
 */
Types.delete("/deletetypes/:id", typesControllers.deleteTypes);

/**
 * @swagger
 * /Types/searchTypes:
 *   get:
 *     tags: [Types]
 *     summary: Search payment methods by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       "200":
 *         description: List of matching payment methods
 *       "400":
 *         description: Search query is required
 *       "500":
 *         description: Server error
 */
Types.get("/searchTypes", typesControllers.searchTypess);

module.exports = Types;
