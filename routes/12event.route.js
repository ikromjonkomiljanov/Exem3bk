const { Router } = require("express");
const Event = Router();
const EventControllers = require("../controllers/12event.controllers");

/**
 * @swagger
 * tags:
 *   name: Event
 *   description: Event method management
 */

/**
 * @swagger
 * /Event/postEvent:
 *   post:
 *     tags: [Event]
 *     summary: Create a new Event method
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               photo:
 *                 type: string
 *               start_date:
 *                 type: string
 *               start_time:
 *                 type: string
 *               finish_date:
 *                 type: string
 *               finish_time:
 *                 type: string
 *               info:
 *                 type: string
 *               event_type_id:
 *                 type: integer
 *               human_category_id:
 *                 type: integer
 *               venue_id:
 *                 type: integer
 *               lang_id:
 *                 type: integer
 *               realse_date:
 *                 type: string
 *     responses:
 *       "201":
 *         description: Event created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
Event.post("/postEvent", EventControllers.createEvent);

/**
 * @swagger
 * /Event/getEvent:
 *   get:
 *     tags: [Event]
 *     summary: Get all Event methods
 *     responses:
 *       "200":
 *         description: List of Event methods
 *       "500":
 *         description: Server error
 */
Event.get("/getEvent", EventControllers.getEvents);

/**
 * @swagger
 * /Event/Eventbyid/{id}:
 *   get:
 *     tags: [Event]
 *     summary: Get Event method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Event method ID
 *     responses:
 *       "200":
 *         description: Event method details
 *       "404":
 *         description: Event method not found
 *       "500":
 *         description: Server error
 */
Event.get("/Eventbyid/:id", EventControllers.getEventById);

/**
 * @swagger
 * /Event/updateEvent/{id}:
 *   put:
 *     tags: [Event]
 *     summary: Update Event method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Event method ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               photo:
 *                 type: string
 *               start_date:
 *                 type: string
 *               start_time:
 *                 type: string
 *               finish_date:
 *                 type: string
 *               finish_time:
 *                 type: string
 *               info:
 *                 type: string
 *               event_type_id:
 *                 type: integer
 *               human_category_id:
 *                 type: integer
 *               venue_id:
 *                 type: integer
 *               lang_id:
 *                 type: integer
 *               realse_date:
 *                 type: string
 *     responses:
 *       "200":
 *         description: Event method updated
 *       "400":
 *         description: Invalid input
 *       "404":
 *         description: Event method not found
 *       "500":
 *         description: Server error
 */
Event.put("/updateEvent/:id", EventControllers.updateEvent);

/**
 * @swagger
 * /Event/deleteEvent/{id}:
 *   delete:
 *     tags: [Event]
 *     summary: Delete Event method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Event method ID
 *     responses:
 *       "204":
 *         description: Event method deleted
 *       "404":
 *         description: Event method not found
 *       "500":
 *         description: Server error
 */
Event.delete("/deleteEvent/:id", EventControllers.deleteEvent);

/**
 * @swagger
 * /Event/searchEvent:
 *   get:
 *     tags: [Event]
 *     summary: Search Event methods by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       "200":
 *         description: List of matching Event methods
 *       "400":
 *         description: Search query is required
 *       "500":
 *         description: Server error
 */
Event.get("/searchEvent", EventControllers.searchEvents);

module.exports = Event;
