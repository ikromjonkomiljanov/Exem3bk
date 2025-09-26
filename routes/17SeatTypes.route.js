const { Router } = require("express");
const SeatTypes = Router();
const SeatTypesControllers = require("../controllers/17SeatType.controllers");

/**
 * @swagger
 * tags:
 *   name: SeatTypes
 *   description: SeatTypes method management
 */

/**
 * @swagger
 * /SeatTypes/postSeatTypes:
 *   post:
 *     tags: [SeatTypes]
 *     summary: Create a new SeatTypes method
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
 *         description: SeatTypes method created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
SeatTypes.post("/postSeatTypes", SeatTypesControllers.createSeatType);

/**
 * @swagger
 * /SeatTypes/getSeatTypes:
 *   get:
 *     tags: [SeatTypes]
 *     summary: Get all SeatTypes methods
 *     responses:
 *       "200":
 *         description: List of SeatTypes methods
 *       "500":
 *         description: Server error
 */
SeatTypes.get("/getSeatTypes", SeatTypesControllers.getSeatTypes);

/**
 * @swagger
 * /SeatTypes/SeatTypesbyid/{id}:
 *   get:
 *     tags: [SeatTypes]
 *     summary: Get SeatTypes method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: SeatTypes method ID
 *     responses:
 *       "200":
 *         description: SeatTypes method details
 *       "404":
 *         description: SeatTypes method not found
 *       "500":
 *         description: Server error
 */
SeatTypes.get("/SeatTypesbyid/:id", SeatTypesControllers.getSeatTypeById);

/**
 * @swagger
 * /SeatTypes/updateSeatTypes/{id}:
 *   put:
 *     tags: [SeatTypes]
 *     summary: Update SeatTypes method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: SeatTypes method ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sector:
 *                 type: integer
 *               row_number:
 *                 type: integer
 *               number:
 *                 type: integer
 *               venue_id:
 *                 type: integer
 *               seatTypes_type_id:
 *                 type: integer
 *               location_in_schema:
 *                 type: integer
 *     responses:
 *       "200":
 *         description: SeatTypes method updated
 *       "400":
 *         description: Invalid input
 *       "404":
 *         description: SeatTypes method not found
 *       "500":
 *         description: Server error
 */
SeatTypes.put("/updateSeatTypes/:id", SeatTypesControllers.updateSeatType);

/**
 * @swagger
 * /SeatTypes/deleteSeatTypes/{id}:
 *   delete:
 *     tags: [SeatTypes]
 *     summary: Delete SeatTypes method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: SeatTypes method ID
 *     responses:
 *       "204":
 *         description: SeatTypes method deleted
 *       "404":
 *         description: SeatTypes method not found
 *       "500":
 *         description: Server error
 */
SeatTypes.delete("/deleteSeatTypes/:id", SeatTypesControllers.deleteSeatType);

/**
 * @swagger
 * /SeatTypes/searchSeatTypes:
 *   get:
 *     tags: [SeatTypes]
 *     summary: Search SeatTypes methods by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       "200":
 *         description: List of matching SeatTypes methods
 *       "400":
 *         description: Search query is required
 *       "500":
 *         description: Server error
 */
SeatTypes.get("/searchSeatTypes", SeatTypesControllers.searchSeatTypes);

module.exports = SeatTypes;