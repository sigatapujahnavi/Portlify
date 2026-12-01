import { Router } from 'express';
import { uploadResumeController , getResumeController} from '../controllers/resume.controller.js';
import { authenticateUser } from '../middlewares/auth.middleware.js';
import {
  uploadResume,
  validatePdfSignature,
} from '../middlewares/upload.middleware.js';

const router = Router();

router.post(
  '/upload',
  authenticateUser,
  uploadResume,
  validatePdfSignature,
  uploadResumeController
);

router.get('/me', authenticateUser, getResumeController);

export default router;