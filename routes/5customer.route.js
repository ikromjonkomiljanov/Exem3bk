const { Router } = require("express");
const customers = Router();
const customersControllers = require("../controllers/5customer.controllers");

/**
 * @swagger
 * tags:
 *   name: Customers
 *   description: customers management
 */

/**
 * @swagger
 * /customers/postcustomer:
 *   post:
 *     tags: [Customers]
 *     summary: Create a new customers
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               phone:
 *                 type: string
 *               hashed_password:
 *                 type: string
 *               email:
 *                 type: string
 *               birth_date:
 *                 type: string
 *               gender:
 *                 type: string
 *               lang_id:
 *                 type: integer
 *               hashed_refresh_token:
 *                 type: string
 *     responses:
 *       "201":
 *         description: customer created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
customers.post("/postcustomer", customersControllers.createCustomer);

/**
 * @swagger
 * /customers/getcustomers:
 *   get:
 *     tags: [Customers]
 *     summary: Get all customers methods
 *     responses:
 *       "200":
 *         description: List of customers methods
 *       "500":
 *         description: Server error
 */
customers.get("/getcustomers", customersControllers.getCustomers);

/**
 * @swagger
 * /customers/customersBy/{id}:
 *   get:
 *     tags: [Customers]
 *     summary: Get customers by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: customers ID
 *     responses:
 *       "200":
 *         description: customer details
 *       "404":
 *         description: customer not found
 *       "500":
 *         description: Server error
 */
customers.get(
  "/customersBy/:id",
  customersControllers.getCustomerById
);

/**
 * @swagger
 * /customers/updatecustomer/{id}:
 *   put:
 *     tags: [Customers]
 *     summary: Update customers by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: customers ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               phone:
 *                 type: string
 *               hashed_password:
 *                 type: string
 *               email:
 *                 type: string
 *               birth_date:
 *                 type: string
 *               gender:
 *                 type: string
 *               lang_id:
 *                 type: integer
 *               password_refresh_token:
 *                 type: string
 *     responses:
 *       "200":
 *         description: customer updated
 *       "400":
 *         description: Invalid input
 *       "404":
 *         description: customer not found
 *       "500":
 *         description: Server error
 */
customers.put(
  "/updatecustomer/:id",
  customersControllers.updateCustomer
);

/**
 * @swagger
 * /customers/deletecustomers/{id}:
 *   delete:
 *     tags: [Customers]
 *     summary: Delete customers by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: customers ID
 *     responses:
 *       "204":
 *         description: customers deleted
 *       "404":
 *         description: customers not found
 *       "500":
 *         description: Server error
 */
customers.delete(
  "/deletecustomers/:id",
  customersControllers.deleteCustomer
);

/**
 * @swagger
 * /customers/searchcustomers:
 *   get:
 *     tags: [Customers]
 *     summary: Search customers by id
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       "200":
 *         description: List of matching customers
 *       "400":
 *         description: Search query is required
 *       "500":
 *         description: Server error
 */
customers.get("/searchcustomers", customersControllers.searchCustomers);

module.exports = customers;
