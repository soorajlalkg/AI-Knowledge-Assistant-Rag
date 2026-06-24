import { Router } from 'express';
import { ChatController } from '../controllers/chatController';
import { validateChat } from '../validators/chatValidator';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Chat
 *   description: Chat routes
 */

/**
 * @swagger
 * /api/chat/session:
 *   post:
 *     summary: Create new session
 *     tags: [Chat]
 *     responses:
 *       200:
 *         description: successful
 */

router.post('/session', ChatController.newSession);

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
 *               - sessionId
 *             properties:
 *               sessionId:
 *                 type: string
 *               question:
 *                 type: string
 *     responses:
 *       200:
 *         description: successful
 */

router.post('/', validateChat, ChatController.chat);

/**
 * @swagger
 * /api/chat/sessions:
 *   get:
 *     summary: Get sessions
 *     tags: [Chat]
 *     responses:
 *       200:
 *         description: successful
 */

router.get('/sessions', ChatController.getSessions);

/**
 * @swagger
 * /api/chat/sessions/{sessionId}:
 *   get:
 *     summary: Get session by id
 *     tags: [Chat]
 *     parameters:
 *       - in: path
 *         name: sessionId
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: successfull
 */

router.get('/sessions/:sessionId', ChatController.getMessages);

export default router;
