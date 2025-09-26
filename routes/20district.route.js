const { Router } = require("express");
const district = Router();
const DistrictControllers = require("../controllers/20district.controllers");

/**
 * @swagger
 * tags:
 *   name: District
 *   description: District method management
 */

/**
 * @swagger
 * /district/postDistrict:
 *   post:
 *     tags: [District]
 *     summary: Create a new District method
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               regionId:
 *                 type: integer
 *     responses:
 *       "201":
 *         description: District method created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
district.post("/postDistrict", DistrictControllers.createDistrict);

/**
 * @swagger
 * /district/getDistrict:
 *   get:
 *     tags: [District]
 *     summary: Get all District methods
 *     responses:
 *       "200":
 *         description: List of District methods
 *       "500":
 *         description: Server error
 */
district.get("/getDistrict", DistrictControllers.getDistricts);

/**
 * @swagger
 * /district/Districtbyid/{id}:
 *   get:
 *     tags: [District]
 *     summary: Get District method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: District method ID
 *     responses:
 *       "200":
 *         description: District method details
 *       "404":
 *         description: District method not found
 *       "500":
 *         description: Server error
 */
district.get("/Districtbyid/:id", DistrictControllers.getDistrictById);

/**
 * @swagger
 * /district/updateDistrict/{id}:
 *   put:
 *     tags: [District]
 *     summary: Update District method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: District method ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               regionId:
 *                 type: integer
 *     responses:
 *       "200":
 *         description: District method updated
 *       "400":
 *         description: Invalid input
 *       "404":
 *         description: District method not found
 *       "500":
 *         description: Server error
 */
district.put("/updateDistrict/:id", DistrictControllers.updateDistrict);

/**
 * @swagger
 * /district/deleteDistrict/{id}:
 *   delete:
 *     tags: [District]
 *     summary: Delete District method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: District method ID
 *     responses:
 *       "204":
 *         description: District method deleted
 *       "404":
 *         description: District method not found
 *       "500":
 *         description: Server error
 */
district.delete("/deleteDistrict/:id", DistrictControllers.deleteDistrict);

/**
 * @swagger
 * /district/searchDistrict:
 *   get:
 *     tags: [District]
 *     summary: Search District methods by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       "200":
 *         description: List of matching District methods
 *       "400":
 *         description: Search query is required
 *       "500":
 *         description: Server error
 */
district.get("/searchDistrict", DistrictControllers.searchDistricts);

module.exports = district;