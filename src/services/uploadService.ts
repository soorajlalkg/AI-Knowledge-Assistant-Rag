import { BadRequest } from '../common/exceptions';
import { UPLOAD_PATH } from '../constants/constants';
import { IngestService } from './injestService';

export class UploadService {
  static async handleFileUploadService(
    file: Express.Multer.File | undefined,
  ): Promise<{ fileName: string; originalName: string; url: string; size: number }> {
    if (!file) {
      throw new BadRequest('No file uploaded');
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

  static async ingestWebsite(url: string): Promise<any> {
    if (!url) {
      throw new BadRequest('No url found');
    }
    try {
      new URL(url);
    } catch {
      throw new BadRequest('Invalid URL');
    }

    const chunks = await IngestService.ingestWebsite(url);

    return {
      ...chunks,
    };
  }
}
