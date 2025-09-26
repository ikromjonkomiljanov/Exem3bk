const { Router } = require("express");
const ticketStatus = Router();
const ticketStatusControllers = require("../controllers/11ticketStatus.controllers");

/**
 * @swagger
 * tags:
 *   name: ticketStatus
 *   description: Payment method management
 */

/**
 * @swagger
 * /ticketStatus/postticketStatus:
 *   post:
 *     tags: [ticketStatus]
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
 *     responses:
 *       "201":
 *         description: payment method created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
ticketStatus.post("/postticketStatus", ticketStatusControllers.createTicketStatus);

/**
 * @swagger
 * /ticketStatus/getticketStatus:
 *   get:
 *     tags: [ticketStatus]
 *     summary: Get all payment methods
 *     responses:
 *       "200":
 *         description: List of payment methods
 *       "500":
 *         description: Server error
 */
ticketStatus.get("/getticketStatus", ticketStatusControllers.getTicketStatuss);

/**
 * @swagger
 * /ticketStatus/ticketStatusbyid/{id}:
 *   get:
 *     tags: [ticketStatus]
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
ticketStatus.get("/ticketStatusbyid/:id", ticketStatusControllers.getTicketStatusById);

/**
 * @swagger
 * /ticketStatus/updateticketStatus/{id}:
 *   put:
 *     tags: [ticketStatus]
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
ticketStatus.put("/updateticketStatus/:id", ticketStatusControllers.updateTicketStatus);

/**
 * @swagger
 * /ticketStatus/deleteticketStatus/{id}:
 *   delete:
 *     tags: [ticketStatus]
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
ticketStatus.delete("/deleteticketStatus/:id", ticketStatusControllers.deleteTicketStatus);

/**
 * @swagger
 * /ticketStatus/searchticketStatus:
 *   get:
 *     tags: [ticketStatus]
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
ticketStatus.get("/searchticketStatus", ticketStatusControllers.searchTicketStatuss);

module.exports = ticketStatus;
