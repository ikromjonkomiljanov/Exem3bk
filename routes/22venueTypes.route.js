const { Router } = require("express");
const VenueTypes = Router();
const VenueTypesControllers = require("../controllers/22venueTypes.controllers");

/**
 * @swagger
 * tags:
 *   name: VenueTypes
 *   description: VenueTypes method management
 */

/**
 * @swagger
 * /VenueTypes/postVenueTypes:
 *   post:
 *     tags: [VenueTypes]
 *     summary: Create a new VenueTypes method
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               venueId:
 *                 type: integer
 *               typeId:
 *                 type: integer
 *     responses:
 *       "201":
 *         description: VenueTypes method created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
VenueTypes.post("/postVenueTypes", VenueTypesControllers.createVenueTypes);

/**
 * @swagger
 * /VenueTypes/getVenueTypes:
 *   get:
 *     tags: [VenueTypes]
 *     summary: Get all VenueTypes methods
 *     responses:
 *       "200":
 *         description: List of VenueTypes methods
 *       "500":
 *         description: Server error
 */
VenueTypes.get("/getVenueTypes", VenueTypesControllers.getVenueTypess);

/**
 * @swagger
 * /VenueTypes/VenueTypesbyid/{id}:
 *   get:
 *     tags: [VenueTypes]
 *     summary: Get VenueTypes method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: VenueTypes method ID
 *     responses:
 *       "200":
 *         description: VenueTypes method details
 *       "404":
 *         description: VenueTypes method not found
 *       "500":
 *         description: Server error
 */
VenueTypes.get("/VenueTypesbyid/:id", VenueTypesControllers.getVenueTypesById);

/**
 * @swagger
 * /VenueTypes/updateVenueTypes/{id}:
 *   put:
 *     tags: [VenueTypes]
 *     summary: Update VenueTypes method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: VenueTypes method ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               venueId:
 *                 type: integer
 *               typeId:
 *                 type: integer
 *     responses:
 *       "200":
 *         description: VenueTypes method updated
 *       "400":
 *         description: Invalid input
 *       "404":
 *         description: VenueTypes method not found
 *       "500":
 *         description: Server error
 */
VenueTypes.put("/updateVenueTypes/:id", VenueTypesControllers.updateVenueTypes);

/**
 * @swagger
 * /VenueTypes/deleteVenueTypes/{id}:
 *   delete:
 *     tags: [VenueTypes]
 *     summary: Delete VenueTypes method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: VenueTypes method ID
 *     responses:
 *       "204":
 *         description: VenueTypes method deleted
 *       "404":
 *         description: VenueTypes method not found
 *       "500":
 *         description: Server error
 */
VenueTypes.delete(
  "/deleteVenueTypes/:id",
  VenueTypesControllers.deleteVenueTypes
);

/**
 * @swagger
 * /VenueTypes/searchVenueTypes:
 *   get:
 *     tags: [VenueTypes]
 *     summary: Search VenueTypes methods by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       "200":
 *         description: List of matching VenueTypes methods
 *       "400":
 *         description: Search query is required
 *       "500":
 *         description: Server error
 */
VenueTypes.get("/searchVenueTypes", VenueTypesControllers.searchVenueTypess);

module.exports = VenueTypes;
