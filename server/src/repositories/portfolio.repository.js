
import { Op } from 'sequelize';
import {
  Portfolio,
  PortfolioGeneration,
} from '../models/index.js';

export const createPortfolio = async (portfolioData) => {
  return await Portfolio.create(portfolioData);
};

export const createPortfolioGeneration = async (generationData) => {
  return await PortfolioGeneration.create(generationData);
};

export const countRecentPortfolioGenerations = async (userId, since) => {
  return await PortfolioGeneration.count({
    where: {
      user_id: userId,
      created_at: {
        [Op.gte]: since,
      },
    },
  });
};

export const findPortfolioByIdAndUser = async (portfolioId, userId) => {
  return await Portfolio.findOne({
    where: {
      id: portfolioId,
      user_id: userId,
    },
  });
};

export const findPortfoliosByUserId = async (userId) => {
  return await Portfolio.findAll({
    where: {
      user_id: userId,
    },
    order: [['created_at', 'DESC']],
  });
};

export const updatePortfolioByIdAndUser = async (
  portfolioId,
  userId,
  updateData
) => {
  const [updatedRows] = await Portfolio.update(updateData, {
    where: {
      id: portfolioId,
      user_id: userId,
    },
  });

  if (updatedRows === 0) {
    return null;
  }

  return await Portfolio.findOne({
    where: {
      id: portfolioId,
      user_id: userId,
    },
  });
};

export const deletePortfolioByIdAndUser = async (
  portfolioId,
  userId
) => {
  const deletedRows = await Portfolio.destroy({
    where: {
      id: portfolioId,
      user_id: userId,
    },
  });

  return deletedRows > 0;
};

