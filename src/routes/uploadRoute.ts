import { Router } from 'express';
import type { RequestHandler } from 'express';
import { uploadController } from '../controllers/uploadController';
import { upload } from '../middlewares/upload';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Uploads
 *   description: Uploads related routes
 */

/**
 * @swagger
 * /api/upload:
 *   post:
 *     summary: Upload pdf
 *     description: Upload pdf to the specified folder.
 *     tags: [Uploads]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                  type: string
 *                  format: binary
 *     responses:
 *       200:
 *         description: File uploaded successfully.
 *       400:
 *         description: Bad request.
 */

router.post(
  '/',
  upload.single('file'),
  uploadController.handleFileUpload as unknown as RequestHandler,
);

/**
 * @swagger
 * /api/upload/website:
 *   post:
 *     summary: Ask question
 *     tags: [Uploads]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - url
 *             properties:
 *               url:
 *                 type: string
 *     responses:
 *       200:
 *         description: successful
 */

router.post('/website', uploadController.ingestWebsite as unknown as RequestHandler);

export default router;
