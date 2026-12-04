import { Template } from '../models/index.js';

export const getActiveTemplates = async () => {
  return await Template.findAll({
    where: {
      is_active: true,
    },
    order: [['display_order', 'ASC']],
  });
};

export const getAllTemplates = async () => {
  return await Template.findAll({
    order: [['display_order', 'ASC']],
  });
};

export const findTemplateById = async (id) => {
  return await Template.findByPk(id);
};

export const findTemplateByKey = async (key) => {
  return await Template.findOne({
    where: { key },
  });
};

export const createTemplate = async (templateData) => {
  return await Template.create(templateData);
};

export const updateTemplate = async (id, templateData) => {
  return await Template.update(templateData, {
    where: { id },
  });
};