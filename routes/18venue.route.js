const { Router } = require("express");
const Venue = Router();
const VenueControllers = require("../controllers/18venue.controllers");

/**
 * @swagger
 * tags:
 *   name: Venue
 *   description: Venue method management
 */

/**
 * @swagger
 * /Venue/postVenue:
 *   post:
 *     tags: [Venue]
 *     summary: Create a new Venue method
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               location:  
 *                 type: string
 *               site:
 *                 type: string
 *               phone:
 *                 type: string
 *               schema:
 *                 type: string
 *               regionId:
 *                 type: integer
 *               districtId:
 *                 type: integer
 *     responses:
 *       "201":
 *         description: Venue method created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
Venue.post("/postVenue", VenueControllers.createVenue);

/**
 * @swagger
 * /Venue/getVenue:
 *   get:
 *     tags: [Venue]
 *     summary: Get all Venue methods
 *     responses:
 *       "200":
 *         description: List of Venue methods
 *       "500":
 *         description: Server error
 */
Venue.get("/getVenue", VenueControllers.getVenues);

/**
 * @swagger
 * /Venue/Venuebyid/{id}:
 *   get:
 *     tags: [Venue]
 *     summary: Get Venue method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Venue method ID
 *     responses:
 *       "200":
 *         description: Venue method details
 *       "404":
 *         description: Venue method not found
 *       "500":
 *         description: Server error
 */
Venue.get("/Venuebyid/:id", VenueControllers.getVenueById);

/**
 * @swagger
 * /Venue/updateVenue/{id}:
 *   put:
 *     tags: [Venue]
 *     summary: Update Venue method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Venue method ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               location:
 *                 type: string
 *               site:
 *                 type: string
 *               phone:
 *                 type: string
 *               schema:
 *                 type: string
 *               regionId:
 *                 type: integer
 *               districtId:
 *                 type: integer
 *     responses:
 *       "200":
 *         description: Venue method updated
 *       "400":
 *         description: Invalid input
 *       "404":
 *         description: Venue method not found
 *       "500":
 *         description: Server error
 */
Venue.put("/updateVenue/:id", VenueControllers.updateVenue);

/**
 * @swagger
 * /Venue/deleteVenue/{id}:
 *   delete:
 *     tags: [Venue]
 *     summary: Delete Venue method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Venue method ID
 *     responses:
 *       "204":
 *         description: Venue method deleted
 *       "404":
 *         description: Venue method not found
 *       "500":
 *         description: Server error
 */
Venue.delete("/deleteVenue/:id", VenueControllers.deleteVenue);

/**
 * @swagger
 * /Venue/searchVenue:
 *   get:
 *     tags: [Venue]
 *     summary: Search Venue methods by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       "200":
 *         description: List of matching Venue methods
 *       "400":
 *         description: Search query is required
 *       "500":
 *         description: Server error
 */
Venue.get("/searchVenue", VenueControllers.searchVenues);

module.exports = Venue;