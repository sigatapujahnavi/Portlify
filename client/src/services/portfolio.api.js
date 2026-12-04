import { get, post, put, remove,getBlob } from "./api";
import API_ENDPOINTS from "./apiEndpoints";

export const generatePortfolio = (templateKey) =>
  post(API_ENDPOINTS.PORTFOLIO.GENERATE, {
    template_key: templateKey,
  });

export const getMyPortfolios = () =>
  get(API_ENDPOINTS.PORTFOLIO.GET_MY_PORTFOLIOS);

export const getPortfolioById = (portfolioId) =>
  get(API_ENDPOINTS.PORTFOLIO.GET_BY_ID(portfolioId));

export const updatePortfolio = (portfolioId, data) =>
  put(API_ENDPOINTS.PORTFOLIO.UPDATE(portfolioId), data);

export const deletePortfolio = (portfolioId) =>
  remove(API_ENDPOINTS.PORTFOLIO.DELETE(portfolioId));

export const downloadPortfolio = (portfolioId) =>
  getBlob(API_ENDPOINTS.PORTFOLIO.DOWNLOAD(portfolioId));