import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { BadRequest } from '../common/exceptions';
import { UPLOAD_PATH } from '../constants/constants';

const uploadDir = path.join(__dirname, `../${UPLOAD_PATH}`);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    const filePath = path.join(uploadDir, file.originalname);

    if (fs.existsSync(filePath)) {
      return cb(new BadRequest('A file with this name already exists'), '');
    }

    cb(null, file.originalname);
  },
});

export const upload = multer({
  storage,

  limits: {
    fileSize: 2 * 1024 * 1024, // 2 MB
  },

  fileFilter: (req, file, cb) => {
    const isPdf =
      file.mimetype === 'application/pdf' &&
      path.extname(file.originalname).toLowerCase() === '.pdf';

    if (!isPdf) {
      return cb(new BadRequest('Only PDF files are allowed'));
    }

    cb(null, true);
  },
});
