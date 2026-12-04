//Portlify/client/src/services/auth.api.js
import { post } from "./api";
import API_ENDPOINTS from "./apiEndpoints";

export const registerUser = (userData) =>
  post(API_ENDPOINTS.AUTH.REGISTER, userData);

export const verifyEmailOtp = (otpData) =>
  post(API_ENDPOINTS.AUTH.VERIFY_EMAIL, otpData);

export const loginUser = (credentials) =>
  post(API_ENDPOINTS.AUTH.LOGIN, credentials);

export const requestPasswordReset = (emailData) =>
  post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, emailData);

export const resetPassword = (resetData) =>
  post(API_ENDPOINTS.AUTH.RESET_PASSWORD, resetData);
