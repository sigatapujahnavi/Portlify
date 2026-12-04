import { get, post, patch } from "./api";
import API_ENDPOINTS from "./apiEndpoints";

export const getAllTemplates = () =>
  get(API_ENDPOINTS.TEMPLATE.GET_ADMIN);

export const createTemplate = (templateData) =>
  post(API_ENDPOINTS.TEMPLATE.CREATE, templateData);

export const updateTemplate = (id, templateData) =>
  patch(API_ENDPOINTS.TEMPLATE.UPDATE(id), templateData);