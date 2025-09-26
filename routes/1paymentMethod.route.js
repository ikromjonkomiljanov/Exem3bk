const { Router } = require("express");
const paymentMethods = Router();
const paymentMethodControllers = require("../controllers/1paymentMethod.controllers");

/**
 * @swagger
 * tags:
 *   name: PaymentMethods
 *   description: Payment method management
 */

/**
 * @swagger
 * /paymentmethods/postpaymentmethod:
 *   post:
 *     tags: [PaymentMethods]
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
paymentMethods.post("/postpaymentmethod", paymentMethodControllers.createPaymentMethod);

/**
 * @swagger
 * /paymentmethods/getpaymentmethods:
 *   get:
 *     tags: [PaymentMethods]
 *     summary: Get all payment methods
 *     responses:
 *       "200":
 *         description: List of payment methods
 *       "500":
 *         description: Server error
 */
paymentMethods.get("/getpaymentmethods", paymentMethodControllers.getPaymentMethods);

/**
 * @swagger
 * /paymentmethods/paymentmethodbyid/{id}:
 *   get:
 *     tags: [PaymentMethods]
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
paymentMethods.get("/paymentmethodbyid/:id", paymentMethodControllers.getPaymentMethodById);

/**
 * @swagger
 * /paymentmethods/updatepaymentmethod/{id}:
 *   put:
 *     tags: [PaymentMethods]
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
paymentMethods.put("/updatepaymentmethod/:id", paymentMethodControllers.updatePaymentMethod);

/**
 * @swagger
 * /paymentmethods/deletepaymentmethod/{id}:
 *   delete:
 *     tags: [PaymentMethods]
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
paymentMethods.delete("/deletepaymentmethod/:id", paymentMethodControllers.deletePaymentMethod);

/**
 * @swagger
 * /paymentmethods/searchpaymentmethods:
 *   get:
 *     tags: [PaymentMethods]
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
paymentMethods.get("/searchpaymentmethods", paymentMethodControllers.searchPaymentMethods);

module.exports = paymentMethods;
