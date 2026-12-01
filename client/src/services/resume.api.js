
import { get, post } from "./api";
import API_ENDPOINTS from "./apiEndpoints";

export const uploadResume = (formData) =>
  post(API_ENDPOINTS.RESUME.UPLOAD, formData);

export const getMyResume = () =>
  get(API_ENDPOINTS.RESUME.GET_MY_RESUME);
