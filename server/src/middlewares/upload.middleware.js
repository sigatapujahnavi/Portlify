//Portlify/server/src/middlewares/upload.middleware.js
import multer from 'multer';

const storage = multer.memoryStorage();

const fileFilter = (req, file, callback) => {
  if (file.mimetype !== 'application/pdf') {
    return callback(
      new Error('Only PDF files are allowed')
    );
  }

  callback(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
    files: 1,
  },
});

export const uploadResume = upload.single('resume');

export const validatePdfSignature = (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'Please upload a resume PDF',
    });
  }

  const pdfSignature = req.file.buffer
    .subarray(0, 5)
    .toString();

  if (pdfSignature !== '%PDF-') {
    return res.status(400).json({
      success: false,
      message: 'Invalid PDF file',
    });
  }

  next();
};