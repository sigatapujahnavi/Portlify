import { Router } from 'express';

import {
  getPublicTemplates,
  getAdminTemplates,
  createTemplate,
  updateTemplate,
} from '../controllers/template.controller.js';

import { authenticateUser } from '../middlewares/auth.middleware.js';
import { authorizeAdmin } from '../middlewares/admin.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';

import {
  createTemplateSchema,
  updateTemplateSchema,
} from '../validators/template.validator.js';

const router = Router();

// Public template catalog
router.get('/', getPublicTemplates);

// Admin-only routes
router.get(
  '/admin',
  authenticateUser,
  authorizeAdmin,
  getAdminTemplates
);

router.post(
  '/admin',
  authenticateUser,
  authorizeAdmin,
  validate(createTemplateSchema),
  createTemplate
);

router.patch(
  '/admin/:id',
  authenticateUser,
  authorizeAdmin,
  validate(updateTemplateSchema),
  updateTemplate
);

export default router;