const { Router } = require("express");
const Ticket = Router();
const TicketControllers = require("../controllers/10ticket.controllers");

/**
 * @swagger
 * tags:
 *   name: Ticket
 *   description: Payment method management
 */

/**
 * @swagger
 * /Ticket/postTicket:
 *   post:
 *     tags: [Ticket]
 *     summary: Create a new payment method
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               event_id:
 *                 type: integer
 *               seat_id:
 *                 type: integer
 *               price:
 *                 type: integer
 *               service_free:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *               ticket_type:
 *                 type: integer
 *     responses:
 *       "201":
 *         description: payment method created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
Ticket.post("/postTicket", TicketControllers.createTicket);

/**
 * @swagger
 * /Ticket/getTicket:
 *   get:
 *     tags: [Ticket]
 *     summary: Get all payment methods
 *     responses:
 *       "200":
 *         description: List of payment methods
 *       "500":
 *         description: Server error
 */
Ticket.get("/getTicket", TicketControllers.getTickets);

/**
 * @swagger
 * /Ticket/Ticketbyid/{id}:
 *   get:
 *     tags: [Ticket]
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
Ticket.get("/Ticketbyid/:id", TicketControllers.getTicketById);

/**
 * @swagger
 * /Ticket/updateTicket/{id}:
 *   put:
 *     tags: [Ticket]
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
 *               event_id:
 *                 type: integer
 *               seat_id:
 *                 type: integer
 *               price:
 *                 type: integer
 *               service_free:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *               ticket_type:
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
Ticket.put("/updateTicket/:id", TicketControllers.updateTicket);

/**
 * @swagger
 * /Ticket/deleteTicket/{id}:
 *   delete:
 *     tags: [Ticket]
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
Ticket.delete("/deleteTicket/:id", TicketControllers.deleteTicket);

/**
 * @swagger
 * /Ticket/searchTicket:
 *   get:
 *     tags: [Ticket]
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
Ticket.get("/searchTicket", TicketControllers.searchTickets);

module.exports = Ticket;
