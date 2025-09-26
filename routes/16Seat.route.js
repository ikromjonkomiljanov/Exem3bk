const { Router } = require("express");
const Seat = Router();
const SeatControllers = require("../controllers/16seat.controllers");

/**
 * @swagger
 * tags:
 *   name: Seat
 *   description: Seat method management
 */

/**
 * @swagger
 * /Seat/postSeat:
 *   post:
 *     tags: [Seat]
 *     summary: Create a new Seat method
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
 *               seat_type_id:
 *                 type: integer
 *               location_in_schema:
 *                 type: integer
 *     responses:
 *       "201":
 *         description: Seat method created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
Seat.post("/postSeat", SeatControllers.createSeat);

/**
 * @swagger
 * /Seat/getSeat:
 *   get:
 *     tags: [Seat]
 *     summary: Get all Seat methods
 *     responses:
 *       "200":
 *         description: List of Seat methods
 *       "500":
 *         description: Server error
 */
Seat.get("/getSeat", SeatControllers.getSeats);

/**
 * @swagger
 * /Seat/Seatbyid/{id}:
 *   get:
 *     tags: [Seat]
 *     summary: Get Seat method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Seat method ID
 *     responses:
 *       "200":
 *         description: Seat method details
 *       "404":
 *         description: Seat method not found
 *       "500":
 *         description: Server error
 */
Seat.get("/Seatbyid/:id", SeatControllers.getSeatById);

/**
 * @swagger
 * /Seat/updateSeat/{id}:
 *   put:
 *     tags: [Seat]
 *     summary: Update Seat method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Seat method ID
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
 *               seat_type_id:
 *                 type: integer
 *               location_in_schema:
 *                 type: integer
 *     responses:
 *       "200":
 *         description: Seat method updated
 *       "400":
 *         description: Invalid input
 *       "404":
 *         description: Seat method not found
 *       "500":
 *         description: Server error
 */
Seat.put("/updateSeat/:id", SeatControllers.updateSeat)

/**
 * @swagger
 * /Seat/deleteSeat/{id}:
 *   delete:
 *     tags: [Seat]
 *     summary: Delete Seat method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Seat method ID
 *     responses:
 *       "204":
 *         description: Seat method deleted
 *       "404":
 *         description: Seat method not found
 *       "500":
 *         description: Server error
 */
Seat.delete("/deleteSeat/:id", SeatControllers.deleteSeat);

/**
 * @swagger
 * /Seat/searchSeat:
 *   get:
 *     tags: [Seat]
 *     summary: Search Seat methods by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       "200":
 *         description: List of matching Seat methods
 *       "400":
 *         description: Search query is required
 *       "500":
 *         description: Server error
 */
Seat.get("/searchSeat", SeatControllers.searchSeats);

module.exports = Seat;
