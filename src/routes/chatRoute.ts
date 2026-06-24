import { Router } from 'express';
import { ChatController } from '../controllers/chatController';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Chat
 *   description: Chat routes
 */

/**
 * @swagger
 * /api/chat:
 *   post:
 *     summary: Ask question
 *     tags: [Chat]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - question
 *             properties:
 *               question:
 *                 type: string
 *     responses:
 *       200:
 *         description: successful
 */

router.post('/', ChatController.chat);

export default router;
