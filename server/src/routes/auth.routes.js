
import { Router } from 'express';
import { registerUser, verifyOtp , loginUser,forgotPassword, resetPassword} from '../controllers/auth.controller.js';
import { registerSchema,verifyOtpSchema, loginSchema , forgotPasswordSchema, resetPasswordSchema} from '../validators/auth.validator.js';
import {validate } from '../middlewares/validate.middleware.js';


const router = Router();

router.post('/register', validate(registerSchema), registerUser);
router.post('/verify-email', validate(verifyOtpSchema), verifyOtp);
router.post('/login', validate(loginSchema), loginUser);
router.post(
  '/forgot-password',
  validate(forgotPasswordSchema),
  forgotPassword
);

router.post(
  '/reset-password',
  validate(resetPasswordSchema),
  resetPassword
);

export default router;
