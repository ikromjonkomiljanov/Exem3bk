const { Router } = require("express");
const carts = Router();
const cartsControllers = require("../controllers/4cart.controllers");

/**
 * @swagger
 * tags:
 *   name: Carts
 *   description: Carts management
 */

/**
 * @swagger
 * /carts/postcarts:
 *   post:
 *     tags: [Carts]
 *     summary: Create a new carts
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *     responses:
 *       "201":
 *         description: cart created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
carts.post("/postcarts", cartsControllers.createCart);

/**
 * @swagger
 * /carts/getcarts:
 *   get:
 *     tags: [Carts]
 *     summary: Get all carts methods
 *     responses:
 *       "200":
 *         description: List of carts methods
 *       "500":
 *         description: Server error
 */
carts.get("/getcarts", cartsControllers.getCarts);

/**
 * @swagger
 * /carts/cartsBy/{id}:
 *   get:
 *     tags: [Carts]
 *     summary: Get carts by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: carts ID
 *     responses:
 *       "200":
 *         description: cart details
 *       "404":
 *         description: cart not found
 *       "500":
 *         description: Server error
 */
carts.get(
  "/cartsBy/:id",
  cartsControllers.getCartById
);

/**
 * @swagger
 * /carts/updatecart/{id}:
 *   put:
 *     tags: [Carts]
 *     summary: Update carts by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: carts ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *                customer_id:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *     responses:
 *       "200":
 *         description: cart updated
 *       "400":
 *         description: Invalid input
 *       "404":
 *         description: cart not found
 *       "500":
 *         description: Server error
 */
carts.put(
  "/updatecart/:id",
  cartsControllers.updateCart
);

/**
 * @swagger
 * /carts/deletecarts/{id}:
 *   delete:
 *     tags: [Carts]
 *     summary: Delete carts by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: carts ID
 *     responses:
 *       "204":
 *         description: carts deleted
 *       "404":
 *         description: carts not found
 *       "500":
 *         description: Server error
 */
carts.delete(
  "/deletecarts/:id",
  cartsControllers.deleteCart
);

/**
 * @swagger
 * /carts/searchcarts:
 *   get:
 *     tags: [Carts]
 *     summary: Search carts by id
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       "200":
 *         description: List of matching carts
 *       "400":
 *         description: Search query is required
 *       "500":
 *         description: Server error
 */
carts.get("/searchcarts", cartsControllers.searchCarts);

module.exports = carts;
