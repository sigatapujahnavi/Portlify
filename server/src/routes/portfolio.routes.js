
import { Router } from 'express';
import { authenticateUser } from '../middlewares/auth.middleware.js';
import { generatePortfolioController,
    getMyPortfoliosController,
    getPortfolioByIdController,
    updatePortfolioController,
    deletePortfolioController,
    downloadPortfolioController
} from '../controllers/portfolio.controller.js';

const router = Router();

router.post(
  '/generate',
  authenticateUser,
  generatePortfolioController
);

router.get('/me', authenticateUser, getMyPortfoliosController);
router.get(
  '/:portfolioId/download',
  authenticateUser,
  downloadPortfolioController
);
router.get('/:portfolioId', authenticateUser, getPortfolioByIdController);
router.put('/:portfolioId', authenticateUser, updatePortfolioController);
router.delete(
  '/:portfolioId',
  authenticateUser,
  deletePortfolioController
);


export default router;
