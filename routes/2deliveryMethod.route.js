const { Router } = require("express");
const delivery = Router();
const deliveryMethodControllers = require("../controllers/2deliveryMethod.controllers");

/**
 * @swagger
 * tags:
 *   name: DeliveryMethods
 *   description: delivery method management
 */

/**
 * @swagger
 * /deliverymethods/postDelivery:
 *   post:
 *     tags: [DeliveryMethods]
 *     summary: Create a new delivery method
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
 *         description: delivery method created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
delivery.post("/postDelivery", deliveryMethodControllers.createDeliveryMethod);

/**
 * @swagger
 * /deliverymethods/getDelivery:
 *   get:
 *     tags: [DeliveryMethods]
 *     summary: Get all delivery methods
 *     responses:
 *       "200":
 *         description: List of delivery methods
 *       "500":
 *         description: Server error
 */
delivery.get("/getDelivery", deliveryMethodControllers.getDeliveryMethods);

/**
 * @swagger
 * /deliverymethods/deliverymethod/{id}:
 *   get:
 *     tags: [DeliveryMethods]
 *     summary: Get delivery method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: delivery method ID
 *     responses:
 *       "200":
 *         description: delivery method details
 *       "404":
 *         description: delivery method not found
 *       "500":
 *         description: Server error
 */
delivery.get("/deliverymethod/:id", deliveryMethodControllers.getDeliveryMethodById);

/**
 * @swagger
 * /deliverymethods/updatedelivery/{id}:
 *   put:
 *     tags: [DeliveryMethods]
 *     summary: Update delivery method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: delivery method ID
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
 *         description: delivery method updated
 *       "400":
 *         description: Invalid input
 *       "404":
 *         description: delivery method not found
 *       "500":
 *         description: Server error
 */
delivery.put("/updatedelivery/:id", deliveryMethodControllers.updateDeliveryMethod);

/**
 * @swagger
 * /deliverymethods/deletedeliverymethod/{id}:
 *   delete:
 *     tags: [DeliveryMethods]
 *     summary: Delete delivery method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: delivery method ID
 *     responses:
 *       "204":
 *         description: delivery method deleted
 *       "404":
 *         description: delivery method not found
 *       "500":
 *         description: Server error
 */
delivery.delete("/deletedeliverymethod/:id", deliveryMethodControllers.deleteDeliveryMethod);

/**
 * @swagger
 * /deliverymethods/searchDeliveryMethods:
 *   get:
 *     tags: [DeliveryMethods]
 *     summary: Search delivery methods by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       "200":
 *         description: List of matching delivery methods
 *       "400":
 *         description: Search query is required
 *       "500":
 *         description: Server error
 */
delivery.get("/searchDeliveryMethods", deliveryMethodControllers.searchDeliveryMethods);

module.exports = delivery;
