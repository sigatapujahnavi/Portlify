
const API_ENDPOINTS = {
  AUTH: {
    REGISTER: "/auth/register",
    VERIFY_EMAIL: "/auth/verify-email",
    LOGIN: "/auth/login",
    FORGOT_PASSWORD: "/auth/forgot-password",
    RESET_PASSWORD: "/auth/reset-password",
  },

  RESUME: {
    UPLOAD: "/resume/upload",
    GET_MY_RESUME: "/resume/me",
  },

    PORTFOLIO: {
    GENERATE: "/portfolio/generate",
    GET_MY_PORTFOLIOS: "/portfolio/me",
    GET_BY_ID: (portfolioId) => `/portfolio/${portfolioId}`,
    UPDATE: (portfolioId) => `/portfolio/${portfolioId}`,
    DELETE: (portfolioId) => `/portfolio/${portfolioId}`,
    DOWNLOAD: (portfolioId) => `/portfolio/${portfolioId}/download`,
  },

    TEMPLATE: {
    GET_ALL: "/templates",
  },
};

export default API_ENDPOINTS;
