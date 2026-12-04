import { get } from "./api";
import API_ENDPOINTS from "./apiEndpoints";

export const getTemplates = () =>
  get(API_ENDPOINTS.TEMPLATE.GET_ALL);