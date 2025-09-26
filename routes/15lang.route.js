const { Router } = require("express");
const Lang = Router();
const LangControllers = require("../controllers/15lang.controllers");

/**
 * @swagger
 * tags:
 *   name: Lang
 *   description: Lang method management
 */

/**
 * @swagger
 * /Lang/postLang:
 *   post:
 *     tags: [Lang]
 *     summary: Create a new Lang method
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
 *         description: Lang method created
 *       "400":
 *         description: Invalid input
 *       "500":
 *         description: Server error
 */
Lang.post("/postLang", LangControllers.createLang);

/**
 * @swagger
 * /Lang/getLang:
 *   get:
 *     tags: [Lang]
 *     summary: Get all Lang methods
 *     responses:
 *       "200":
 *         description: List of Lang methods
 *       "500":
 *         description: Server error
 */
Lang.get("/getLang", LangControllers.getLangs);

/**
 * @swagger
 * /Lang/Langbyid/{id}:
 *   get:
 *     tags: [Lang]
 *     summary: Get Lang method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Lang method ID
 *     responses:
 *       "200":
 *         description: Lang method details
 *       "404":
 *         description: Lang method not found
 *       "500":
 *         description: Server error
 */
Lang.get("/Langbyid/:id", LangControllers.getLangById);

/**
 * @swagger
 * /Lang/updateLang/{id}:
 *   put:
 *     tags: [Lang]
 *     summary: Update Lang method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Lang method ID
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
 *         description: Lang method updated
 *       "400":
 *         description: Invalid input
 *       "404":
 *         description: Lang method not found
 *       "500":
 *         description: Server error
 */
Lang.put("/updateLang/:id", LangControllers.updateLang);

/**
 * @swagger
 * /Lang/deleteLang/{id}:
 *   delete:
 *     tags: [Lang]
 *     summary: Delete Lang method by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Lang method ID
 *     responses:
 *       "204":
 *         description: Lang method deleted
 *       "404":
 *         description: Lang method not found
 *       "500":
 *         description: Server error
 */
Lang.delete("/deleteLang/:id", LangControllers.deleteLang);

/**
 * @swagger
 * /Lang/searchLang:
 *   get:
 *     tags: [Lang]
 *     summary: Search Lang methods by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       "200":
 *         description: List of matching Lang methods
 *       "400":
 *         description: Search query is required
 *       "500":
 *         description: Server error
 */
Lang.get("/searchLang", LangControllers.searchLangs);

module.exports = Lang;
