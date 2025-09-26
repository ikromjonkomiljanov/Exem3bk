const { Router } = require("express");
const item = Router();
const CartItemControllers = require("../controllers/9cartItem.controllers");

/**
 * @swagger
 * tags:
 *   name: CartItem
 *   description: CartItem method management
 */

/**
 * @swagger
 * /CartItem/postCartItem:
 *   post:
 *     tags: [CartItem]
 *     summary: Create a new CartItem method
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ticket_id:
 *                 type: integer
 *               cart_id:
 *                 type: integer
 *     responses:
 *       "201":
 *         description: CartItem method created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
item.post("/postCartItem", CartItemControllers.createCartItem);

/**
 * @swagger
 * /CartItem/getCartItem:
 *   get:
 *     tags: [CartItem]
 *     summary: Get all CartItem methods
 *     responses:
 *       "200":
 *         description: List of CartItem methods
 *       "500":
 *         description: Server error
 */
item.get("/getCartItem", CartItemControllers.getCartItems);

/**
 * @swagger
 * /CartItem/CartItembyid/{id}:
 *   get:
 *     tags: [CartItem]
 *     summary: Get CartItem method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: CartItem method ID
 *     responses:
 *       "200":
 *         description: CartItem method details
 *       "404":
 *         description: CartItem method not found
 *       "500":
 *         description: Server error
 */
item.get("/CartItembyid/:id", CartItemControllers.getCartItemById);

/**
 * @swagger
 * /CartItem/updateCartItem/{id}:
 *   put:
 *     tags: [CartItem]
 *     summary: Update CartItem method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: CartItem method ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               login:
 *                 type: string
 *               hashed_password:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_creator:
 *                 type: boolean
 *               hashed_refresh_token:
 *                 type: string
 *     responses:
 *       "200":
 *         description: CartItem method updated
 *       "400":
 *         description: Invalid input
 *       "404":
 *         description: CartItem method not found
 *       "500":
 *         description: Server error
 */
item.put("/updateCartItem/:id", CartItemControllers.updateCartItem);

/**
 * @swagger
 * /CartItem/deleteCartItem/{id}:
 *   delete:
 *     tags: [CartItem]
 *     summary: Delete CartItem method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: CartItem method ID
 *     responses:
 *       "204":
 *         description: CartItem method deleted
 *       "404":
 *         description: CartItem method not found
 *       "500":
 *         description: Server error
 */
item.delete("/deleteCartItem/:id", CartItemControllers.deleteCartItem);

/**
 * @swagger
 * /CartItem/searchCartItem:
 *   get:
 *     tags: [CartItem]
 *     summary: Search CartItem methods by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       "200":
 *         description: List of matching CartItem methods
 *       "400":
 *         description: Search query is required
 *       "500":
 *         description: Server error
 */
item.get("/searchCartItem", CartItemControllers.searchCartItems);

module.exports = item;
