import {
  getActiveTemplates,
  getAllTemplates,
  findTemplateById,
  createTemplate,
  updateTemplate,
} from '../repositories/template.repository.js';

export const getPublicTemplatesService = async () => {
  return await getActiveTemplates();
};

export const getAdminTemplatesService = async () => {
  return await getAllTemplates();
};

export const createTemplateService = async (templateData) => {
  return await createTemplate(templateData);
};

export const updateTemplateService = async (id, templateData) => {
  const template = await findTemplateById(id);

  if (!template) {
    const error = new Error('Template not found');
    error.statusCode = 404;
    throw error;
  }

  await updateTemplate(id, templateData);

  return await findTemplateById(id);
};