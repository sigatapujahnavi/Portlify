
import { 
          generatePortfolioService,
          updatePortfolioService,
          deletePortfolioService
 } from '../services/portfolio.service.js';
import { findPortfoliosByUserId,findPortfolioByIdAndUser } from '../repositories/portfolio.repository.js';

import { generatePortfolioDownload } from '../services/portfolio-export.service.js';

export const generatePortfolioController = async (req, res) => {
  try {
    const { template_key } = req.body;

    const portfolio = await generatePortfolioService(
      req.user.id,
      template_key
    );

    return res.status(201).json({
      success: true,
      message: 'Portfolio generated successfully',
      data: portfolio,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Failed to generate portfolio',
    });
  }
};

export const getMyPortfoliosController = async (req, res) => {
  try {
    const portfolios = await findPortfoliosByUserId(req.user.id);

    return res.status(200).json({
      success: true,
      message: 'Portfolios retrieved successfully',
      data: portfolios,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve portfolios',
    });
  }
};


export const getPortfolioByIdController = async (req, res) => {
  try {
    const { portfolioId } = req.params;

    const portfolio = await findPortfolioByIdAndUser(
      portfolioId,
      req.user.id
    );

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Portfolio retrieved successfully',
      data: portfolio,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve portfolio',
    });
  }
};


export const updatePortfolioController = async (req, res) => {
  try {
    const updatedPortfolio = await updatePortfolioService(
      req.user.id,
      req.params.portfolioId,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: 'Portfolio updated successfully',
      data: updatedPortfolio,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Failed to update portfolio',
    });
  }
};

export const deletePortfolioController = async (req, res) => {
  try {
    await deletePortfolioService(
      req.user.id,
      req.params.portfolioId
    );

    return res.status(200).json({
      success: true,
      message: 'Portfolio deleted successfully',
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Failed to delete portfolio',
    });
  }
};

export const downloadPortfolioController = async (req, res) => {
  try {
    const { portfolioId } = req.params;

    const { buffer, filename } = await generatePortfolioDownload(
      req.user.id,
      portfolioId
    );

    res.setHeader(
      'Content-Type',
      'application/zip'
    );

    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${filename}"`
    );

    res.setHeader(
      'Content-Length',
      buffer.length
    );

    return res.status(200).send(buffer);

  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Failed to download portfolio',
    });
  }
};

