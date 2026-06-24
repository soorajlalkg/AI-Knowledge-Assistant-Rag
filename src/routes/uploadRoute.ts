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
 *     security:
 *       - bearerAuth: []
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

export default router;
