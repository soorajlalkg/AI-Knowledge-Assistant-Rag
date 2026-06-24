import type { Request, Response } from 'express';
import { goodResponse } from '../utils/response';
import { UploadService } from '../services/uploadService';

export class uploadController {
  static handleFileUpload = async (req: Request, res: Response): Promise<void> => {
    const data = await UploadService.handleFileUploadService(req.file);
    res.json(goodResponse({ data }, 'File uploaded successfully'));
  };
}
