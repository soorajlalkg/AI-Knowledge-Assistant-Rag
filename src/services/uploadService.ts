import { BadRequest } from '../common/exceptions';
import { UPLOAD_PATH } from '../constants/constants';
import { IngestService } from './injestService';

export class UploadService {
  static async handleFileUploadService(
    file: Express.Multer.File | undefined,
  ): Promise<{ fileName: string; originalName: string; url: string; size: number }> {
    if (!file) {
      throw new Error('No file uploaded');
    }

    const chunks = await IngestService.processPdf(file.filename);

    return {
      fileName: file.filename,
      originalName: file.originalname,
      url: `/${UPLOAD_PATH}/${file.filename}`,
      size: file.size,
      ...chunks,
    };
  }
}
