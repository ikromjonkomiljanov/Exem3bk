const { Router } = require("express");
const EventType = Router();
const EventTypeControllers = require("../controllers/13eventType.controllers");

/**
 * @swagger
 * tags:
 *   name: EventType
 *   description: Payment method management
 */

/**
 * @swagger
 * /EventType/postEventType:
 *   post:
 *     tags: [EventType]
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
 *               parent_event_type_id:
 *                 type: integer
 *     responses:
 *       "201":
 *         description: payment method created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
EventType.post("/postEventType", EventTypeControllers.createEventType);

/**
 * @swagger
 * /EventType/getEventType:
 *   get:
 *     tags: [EventType]
 *     summary: Get all payment methods
 *     responses:
 *       "200":
 *         description: List of payment methods
 *       "500":
 *         description: Server error
 */
EventType.get("/getEventType", EventTypeControllers.getEventTypes);

/**
 * @swagger
 * /EventType/EventTypebyid/{id}:
 *   get:
 *     tags: [EventType]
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
EventType.get("/EventTypebyid/:id", EventTypeControllers.getEventTypeById);

/**
 * @swagger
 * /EventType/updateEventType/{id}:
 *   put:
 *     tags: [EventType]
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
 *               parent_event_type_id:
 *                 type: integer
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
EventType.put("/updateEventType/:id", EventTypeControllers.updateEventType);

/**
 * @swagger
 * /EventType/deleteEventType/{id}:
 *   delete:
 *     tags: [EventType]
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
EventType.delete("/deleteEventType/:id", EventTypeControllers.deleteEventType);

/**
 * @swagger
 * /EventType/searchEventType:
 *   get:
 *     tags: [EventType]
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
EventType.get("/searchEventType", EventTypeControllers.searchEventTypes);

module.exports = EventType;
