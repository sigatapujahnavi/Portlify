
import { randomUUID } from 'node:crypto';
import { findResumeByUserId } from '../repositories/resume.repository.js';
import {
  createPortfolio,
  createPortfolioGeneration,
  countRecentPortfolioGenerations,
  updatePortfolioByIdAndUser,
  deletePortfolioByIdAndUser,
} from '../repositories/portfolio.repository.js';
import { generatePortfolioWithAI } from './portfolio-ai.service.js';

const SUPPORTED_TEMPLATES = ['modern', 'minimal', 'creative'];

export const generatePortfolioService = async (userId, templateKey) => {
  if (!userId) {
    throw new Error('Authenticated user is required');
  }

  

  if (!templateKey) {
    throw new Error('Template selection is required');
  }

  if (!SUPPORTED_TEMPLATES.includes(templateKey)) {
    const error = new Error('Invalid portfolio template selected');
    error.statusCode = 400;
    throw error;
  }

  const resume = await findResumeByUserId(userId);

  if (!resume || !resume.parsed_data) {
    const error = new Error('Please upload a resume before generating a portfolio');
    error.statusCode = 404;
    throw error;
  }

  // Check the rolling 24-hour generation limit.
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);

  const recentGenerations = await countRecentPortfolioGenerations(
    userId,
    since
  );

  if (recentGenerations >= 2) {
    const error = new Error(
      'You have reached the limit of 2 portfolio generations in 24 hours'
    );
    error.statusCode = 429;
    throw error;
  }

  // Generate only the professional summary using AI.
  const generatedContent = await generatePortfolioWithAI(
    resume.parsed_data
  );

  // Preserve all original normalized resume sections.
  const portfolioData = {
    ...resume.parsed_data,
    ...generatedContent,
  };

  const fullName =
    resume.parsed_data.personal_details?.full_name || 'My';

  const slug = `${fullName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}-${randomUUID().slice(0, 8)}`;

  const portfolio = await createPortfolio({
    user_id: userId,
    resume_id: resume.id,
    title: `${fullName}'s Portfolio`,
    slug,
    template_key: templateKey,
    portfolio_data: portfolioData,
  });

  // Record this generation for usage-limit tracking.
  await createPortfolioGeneration({
    user_id: userId,
    portfolio_id: portfolio.id,
  });

  return portfolio;
};


export const updatePortfolioService = async (
  userId,
  portfolioId,
  updateData
) => {
  if (!userId || !portfolioId) {
    throw new Error('User ID and portfolio ID are required');
  }

  if (!updateData || typeof updateData !== 'object' || Array.isArray(updateData)) {
    const error = new Error('Valid portfolio data is required');
    error.statusCode = 400;
    throw error;
  }

  const allowedFields = ['title', 'template_key', 'portfolio_data'];

  const filteredData = {};

  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(updateData, field)) {
      filteredData[field] = updateData[field];
    }
  }

  if (Object.keys(filteredData).length === 0) {
    const error = new Error('No valid fields provided for update');
    error.statusCode = 400;
    throw error;
  }

  if (
    filteredData.title !== undefined &&
    (typeof filteredData.title !== 'string' ||
      !filteredData.title.trim() ||
      filteredData.title.length > 150)
  ) {
    const error = new Error('Portfolio title must be between 1 and 150 characters');
    error.statusCode = 400;
    throw error;
  }

 if (
  filteredData.template_key !== undefined &&
  !SUPPORTED_TEMPLATES.includes(filteredData.template_key)
) {
  const error = new Error('Invalid template key');
  error.statusCode = 400;
  throw error;
}

  if (
    filteredData.portfolio_data !== undefined &&
    (!filteredData.portfolio_data ||
      typeof filteredData.portfolio_data !== 'object' ||
      Array.isArray(filteredData.portfolio_data))
  ) {
    const error = new Error('Portfolio data must be a valid object');
    error.statusCode = 400;
    throw error;
  }

  if (filteredData.title !== undefined) {
    filteredData.title = filteredData.title.trim();
  }

  const updatedPortfolio = await updatePortfolioByIdAndUser(
    portfolioId,
    userId,
    filteredData
  );

  if (!updatedPortfolio) {
    const error = new Error('Portfolio not found');
    error.statusCode = 404;
    throw error;
  }

  return updatedPortfolio;
};

export const deletePortfolioService = async (userId, portfolioId) => {
  if (!userId || !portfolioId) {
    throw new Error('User ID and portfolio ID are required');
  }

  const deleted = await deletePortfolioByIdAndUser(
    portfolioId,
    userId
  );

  if (!deleted) {
    const error = new Error('Portfolio not found');
    error.statusCode = 404;
    throw error;
  }

  return true;
};

