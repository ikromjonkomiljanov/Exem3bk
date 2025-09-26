const { Router } = require("express");
const booking = Router();
const bookingControllers = require("../controllers/3booking.controllers");

/**
 * @swagger
 * tags:
 *   name: Booking
 *   description: Booking management
 */

/**
 * @swagger
 * /booking/postbooking:
 *   post:
 *     tags: [Booking]
 *     summary: Create a new booking
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cart_id:
 *                 type: integer
 *               payment_method_id:
 *                 type: integer
 *               delivery_method_id:
 *                 type: integer
 *               discount_coupon_id:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *     responses:
 *       "201":
 *         description: booking method created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
booking.post("/postbooking", bookingControllers.createBooking);

/**
 * @swagger
 * /Booking/getBooking:
 *   get:
 *     tags: [Booking]
 *     summary: Get all booking methods
 *     responses:
 *       "200":
 *         description: List of booking methods
 *       "500":
 *         description: Server error
 */
booking.get("/getBooking", bookingControllers.getBookings);

/**
 * @swagger
 * /booking/bookingBy/{id}:
 *   get:
 *     tags: [Booking]
 *     summary: Get booking by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: booking ID
 *     responses:
 *       "200":
 *         description: booking details
 *       "404":
 *         description: booking not found
 *       "500":
 *         description: Server error
 */
booking.get(
  "/bookingBy/:id",
  bookingControllers.getBookingById
);

/**
 * @swagger
 * /booking/updateBooking/{id}:
 *   put:
 *     tags: [Booking]
 *     summary: Update booking by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: booking ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *                cart_id:
 *                 type: integer
 *               booking_method_id:
 *                 type: integer
 *               delivery_method_id:
 *                 type: integer
 *               discount_coupon_id:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *     responses:
 *       "200":
 *         description: booking updated
 *       "400":
 *         description: Invalid input
 *       "404":
 *         description: booking not found
 *       "500":
 *         description: Server error
 */
booking.put(
  "/updateBooking/:id",
  bookingControllers.updateBooking
);

/**
 * @swagger
 * /booking/deleteBooking/{id}:
 *   delete:
 *     tags: [Booking]
 *     summary: Delete booking by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: booking ID
 *     responses:
 *       "204":
 *         description: booking deleted
 *       "404":
 *         description: booking not found
 *       "500":
 *         description: Server error
 */
booking.delete(
  "/deleteBooking/:id",
  bookingControllers.deleteBooking
);

/**
 * @swagger
 * /booking/searchBooking:
 *   get:
 *     tags: [Booking]
 *     summary: Search booking by id
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       "200":
 *         description: List of matching booking methods
 *       "400":
 *         description: Search query is required
 *       "500":
 *         description: Server error
 */
booking.get("/searchBooking", bookingControllers.searchBookings);

module.exports = booking;
