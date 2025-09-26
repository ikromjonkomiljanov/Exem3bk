const { Router } = require("express");
const Region = Router();
const RegionControllers = require("../controllers/19region.controllers");

/**
 * @swagger
 * tags:
 *   name: Region
 *   description: Region method management
 */

/**
 * @swagger
 * /Region/postRegion:
 *   post:
 *     tags: [Region]
 *     summary: Create a new Region method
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
 *         description: Region method created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
Region.post("/postRegion",RegionControllers.createRegion);

/**
 * @swagger
 * /Region/getRegion:
 *   get:
 *     tags: [Region]
 *     summary: Get all Region methods
 *     responses:
 *       "200":
 *         description: List of Region methods
 *       "500":
 *         description: Server error
 */
Region.get("/getRegion", RegionControllers.getRegions);

/**
 * @swagger
 * /Region/Regionbyid/{id}:
 *   get:
 *     tags: [Region]
 *     summary: Get Region method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Region method ID
 *     responses:
 *       "200":
 *         description: Region method details
 *       "404":
 *         description: Region method not found
 *       "500":
 *         description: Server error
 */
Region.get("/Regionbyid/:id", RegionControllers.getRegionById);

/**
 * @swagger
 * /Region/updateRegion/{id}:
 *   put:
 *     tags: [Region]
 *     summary: Update Region method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Region method ID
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
 *         description: Region method updated
 *       "400":
 *         description: Invalid input
 *       "404":
 *         description: Region method not found
 *       "500":
 *         description: Server error
 */
Region.put("/updateRegion/:id", RegionControllers.updateRegion);

/**
 * @swagger
 * /Region/deleteRegion/{id}:
 *   delete:
 *     tags: [Region]
 *     summary: Delete Region method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Region method ID
 *     responses:
 *       "204":
 *         description: Region method deleted
 *       "404":
 *         description: Region method not found
 *       "500":
 *         description: Server error
 */
Region.delete("/deleteRegion/:id", RegionControllers.deleteRegion);

/**
 * @swagger
 * /Region/searchRegion:
 *   get:
 *     tags: [Region]
 *     summary: Search Region methods by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       "200":
 *         description: List of matching Region methods
 *       "400":
 *         description: Search query is required
 *       "500":
 *         description: Server error
 */
Region.get("/searchRegion", RegionControllers.searchRegions);

module.exports = Region;