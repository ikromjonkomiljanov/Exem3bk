const { Router } = require("express");
const customerCard = Router();
const customerCardsControllers = require("../controllers/6customerCard.controllers");

/**
 * @swagger
 * tags:
 *   name: CustomerCards
 *   description: customerCards management
 */

/**
 * @swagger
 * /customercards/postcustomer:
 *   post:
 *     tags: [CustomerCards]
 *     summary: Create a new customerCards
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
 *               phone:
 *                 type: string
 *               number:
 *                 type: string
 *               year:
 *                 type: string
 *               month:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_main:
 *                 type: boolean
 *     responses:
 *       "201":
 *         description: customer created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
customerCard.post("/postcustomer", customerCardsControllers.createCustomerCard);

/**
 * @swagger
 * /customercards/getcustomerCards:
 *   get:
 *     tags: [CustomerCards]
 *     summary: Get all customerCards methods
 *     responses:
 *       "200":
 *         description: List of customerCards methods
 *       "500":
 *         description: Server error
 */
customerCard.get("/getcustomerCards", customerCardsControllers.getCustomerCards);

/**
 * @swagger
 * /customercards/customerCardsBy/{id}:
 *   get:
 *     tags: [CustomerCards]
 *     summary: Get customerCards by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: customerCards ID
 *     responses:
 *       "200":
 *         description: customer details
 *       "404":
 *         description: customer not found
 *       "500":
 *         description: Server error
 */
customerCard.get(
  "/customerCardsBy/:id",
  customerCardsControllers.getCustomerCardById
);

/**
 * @swagger
 * /customercards/updatecustomer/{id}:
 *   put:
 *     tags: [CustomerCards]
 *     summary: Update customerCards by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: customerCards ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
*               customer_id:
 *                 type: integer
 *               phone:
 *                 type: string
 *               name:
 *                 type: string
 *               number:
 *                 type: string
 *               year:
 *                 type: string
 *               month:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_main:
 *                 type: boolean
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
customerCard.put(
  "/updatecustomer/:id",
  customerCardsControllers.updateCustomerCard
);

/**
 * @swagger
 * /customercards/deletecustomerCards/{id}:
 *   delete:
 *     tags: [CustomerCards]
 *     summary: Delete customerCards by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: customerCards ID
 *     responses:
 *       "204":
 *         description: customerCards deleted
 *       "404":
 *         description: customerCards not found
 *       "500":
 *         description: Server error
 */
customerCard.delete(
  "/deletecustomerCards/:id",
  customerCardsControllers.deleteCustomerCard
);

/**
 * @swagger
 * /customercards/searchcustomerCards:
 *   get:
 *     tags: [CustomerCards]
 *     summary: Search customerCards by id
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       "200":
 *         description: List of matching customerCards
 *       "400":
 *         description: Search query is required
 *       "500":
 *         description: Server error
 */
customerCard.get("/searchcustomerCards", customerCardsControllers.searchCustomerCards);

module.exports = customerCard;
