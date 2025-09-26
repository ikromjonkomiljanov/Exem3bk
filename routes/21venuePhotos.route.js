const { Router } = require("express");
const getVenuePhoto = Router();
const getVenuePhotoControllers = require("../controllers/21venuePhotos.controllers");

/**
 * @swagger
 * tags:
 *   name: getVenuePhoto
 *   description: getVenuePhoto method management
 */

/**
 * @swagger
 * /getVenuePhoto/postgetVenuePhoto:
 *   post:
 *     tags: [getVenuePhoto]
 *     summary: Create a new getVenuePhoto method
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               venueId:
 *                 type: integer
 *               url:
 *                 type: string
 *     responses:
 *       "201":
 *         description: getVenuePhoto method created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
getVenuePhoto.post("/postgetVenuePhoto", getVenuePhotoControllers.createVenuePhoto);

/**
 * @swagger
 * /getVenuePhoto/getgetVenuePhoto:
 *   get:
 *     tags: [getVenuePhoto]
 *     summary: Get all getVenuePhoto methods
 *     responses:
 *       "200":
 *         description: List of getVenuePhoto methods
 *       "500":
 *         description: Server error
 */
getVenuePhoto.get("/getgetVenuePhoto", getVenuePhotoControllers.getVenuePhotos);

/**
 * @swagger
 * /getVenuePhoto/getVenuePhotobyid/{id}:
 *   get:
 *     tags: [getVenuePhoto]
 *     summary: Get getVenuePhoto method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: getVenuePhoto method ID
 *     responses:
 *       "200":
 *         description: getVenuePhoto method details
 *       "404":
 *         description: getVenuePhoto method not found
 *       "500":
 *         description: Server error
 */
getVenuePhoto.get("/getVenuePhotobyid/:id", getVenuePhotoControllers.getVenuePhotoById);

/**
 * @swagger
 * /getVenuePhoto/updategetVenuePhoto/{id}:
 *   put:
 *     tags: [getVenuePhoto]
 *     summary: Update getVenuePhoto method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: getVenuePhoto method ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               venueId:
 *                 type: integer
 *               url:
 *                 type: string
 *     responses:
 *       "200":
 *         description: getVenuePhoto method updated
 *       "400":
 *         description: Invalid input
 *       "404":
 *         description: getVenuePhoto method not found
 *       "500":
 *         description: Server error
 */
getVenuePhoto.put("/updategetVenuePhoto/:id", getVenuePhotoControllers.updateVenuePhoto);

/**
 * @swagger
 * /getVenuePhoto/deletegetVenuePhoto/{id}:
 *   delete:
 *     tags: [getVenuePhoto]
 *     summary: Delete getVenuePhoto method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: getVenuePhoto method ID
 *     responses:
 *       "204":
 *         description: getVenuePhoto method deleted
 *       "404":
 *         description: getVenuePhoto method not found
 *       "500":
 *         description: Server error
 */
getVenuePhoto.delete("/deletegetVenuePhoto/:id", getVenuePhotoControllers.deleteVenuePhoto);

/**
 * @swagger
 * /getVenuePhoto/searchgetVenuePhoto:
 *   get:
 *     tags: [getVenuePhoto]
 *     summary: Search getVenuePhoto methods by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       "200":
 *         description: List of matching getVenuePhoto methods
 *       "400":
 *         description: Search query is required
 *       "500":
 *         description: Server error
 */
getVenuePhoto.get("/searchgetVenuePhoto", getVenuePhotoControllers.searchVenuePhotos);

module.exports = getVenuePhoto;