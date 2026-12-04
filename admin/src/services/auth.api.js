import { post } from "./api";
import API_ENDPOINTS from "./apiEndpoints";

export const loginAdmin = (credentials) =>
  post(API_ENDPOINTS.AUTH.LOGIN, credentials);