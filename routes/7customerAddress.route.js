const { Router } = require("express");
const address = Router();
const CustomerAddressControllers = require("../controllers/7customerAddress.controllers");

/**
 * @swagger
 * tags:
 *   name: CustomerAddress
 *   description: Payment method management
 */

/**
 * @swagger
 * /CustomerAddress/postCustomerAddress:
 *   post:
 *     tags: [CustomerAddress]
 *     summary: Create a new payment method
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: integer
 *               name:
 *                 type: string
 *               region_id:
 *                 type: integer
 *               district_id:
 *                 type: integer
 *               street:
 *                 type: string
 *               house:
 *                 type: string
 *               flat:
 *                 type: string
 *               post_index:
 *                 type: string
 *               location:
 *                 type: string
 *               info:
 *                 type: string
 *     responses:
 *       "201":
 *         description: payment method created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
address.post("/postCustomerAddress", CustomerAddressControllers.createCustomerAddress);

/**
 * @swagger
 * /CustomerAddress/getCustomerAddress:
 *   get:
 *     tags: [CustomerAddress]
 *     summary: Get all payment methods
 *     responses:
 *       "200":
 *         description: List of payment methods
 *       "500":
 *         description: Server error
 */
address.get("/getCustomerAddress", CustomerAddressControllers.getCustomerAddress);

/**
 * @swagger
 * /CustomerAddress/CustomerAddressbyid/{id}:
 *   get:
 *     tags: [CustomerAddress]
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
address.get("/CustomerAddressbyid/:id", CustomerAddressControllers.getCustomerAddressById);

/**
 * @swagger
 * /CustomerAddress/updateCustomerAddress/{id}:
 *   put:
 *     tags: [CustomerAddress]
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
 *               customer_id:
 *                 type: integer
 *               name:
 *                 type: string
 *               region_id:
 *                 type: integer
 *               district_id:
 *                 type: integer
 *               street:
 *                 type: string
 *               house:
 *                 type: string
 *               flat:
 *                 type: string
 *               post_index:
 *                 type: string
 *               location:
 *                 type: string
 *               info:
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
address.put("/updateCustomerAddress/:id", CustomerAddressControllers.updateCustomerAddress);

/**
 * @swagger
 * /CustomerAddress/deleteCustomerAddress/{id}:
 *   delete:
 *     tags: [CustomerAddress]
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
address.delete("/deleteCustomerAddress/:id", CustomerAddressControllers.deleteCustomerAddress);

/**
 * @swagger
 * /CustomerAddress/searchCustomerAddress:
 *   get:
 *     tags: [CustomerAddress]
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
address.get("/searchCustomerAddress", CustomerAddressControllers.searchCustomerAddresss);

module.exports = address;
