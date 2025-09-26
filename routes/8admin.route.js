const { Router } = require("express");
const admin = Router();
const adminControllers = require("../controllers/8admin.controllers");

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: admin method management
 */

/**
 * @swagger
 * /admin/postadmin:
 *   post:
 *     tags: [Admin]
 *     summary: Create a new admin method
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
 *       "201":
 *         description: admin method created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
admin.post("/postadmin", adminControllers.createAdmin);

/**
 * @swagger
 * /admin/getAdmin:
 *   get:
 *     tags: [Admin]
 *     summary: Get all admin methods
 *     responses:
 *       "200":
 *         description: List of admin methods
 *       "500":
 *         description: Server error
 */
admin.get("/getAdmin", adminControllers.getAdmins);

/**
 * @swagger
 * /admin/adminbyid/{id}:
 *   get:
 *     tags: [Admin]
 *     summary: Get admin method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: admin method ID
 *     responses:
 *       "200":
 *         description: admin method details
 *       "404":
 *         description: admin method not found
 *       "500":
 *         description: Server error
 */
admin.get("/adminbyid/:id", adminControllers.getAdminById);

/**
 * @swagger
 * /admin/updateadmin/{id}:
 *   put:
 *     tags: [Admin]
 *     summary: Update admin method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: admin method ID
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
 *         description: admin method updated
 *       "400":
 *         description: Invalid input
 *       "404":
 *         description: admin method not found
 *       "500":
 *         description: Server error
 */
admin.put("/updateadmin/:id", adminControllers.updateAdmin);

/**
 * @swagger
 * /admin/deleteadmin/{id}:
 *   delete:
 *     tags: [Admin]
 *     summary: Delete admin method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: admin method ID
 *     responses:
 *       "204":
 *         description: admin method deleted
 *       "404":
 *         description: admin method not found
 *       "500":
 *         description: Server error
 */
admin.delete("/deleteadmin/:id", adminControllers.deleteAdmin);

/**
 * @swagger
 * /admin/searchAdmin:
 *   get:
 *     tags: [Admin]
 *     summary: Search admin methods by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       "200":
 *         description: List of matching admin methods
 *       "400":
 *         description: Search query is required
 *       "500":
 *         description: Server error
 */
admin.get("/searchAdmin", adminControllers.searchAdmins);

module.exports = admin;
