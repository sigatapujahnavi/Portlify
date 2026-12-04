import {
  getPublicTemplatesService,
  getAdminTemplatesService,
  createTemplateService,
  updateTemplateService,
} from '../services/template.service.js';

export const getPublicTemplates = async (req, res) => {
  try {
    const templates = await getPublicTemplatesService();

    res.status(200).json({
      success: true,
      data: templates,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Internal Server Error',
    });
  }
};

export const getAdminTemplates = async (req, res) => {
  try {
    const templates = await getAdminTemplatesService();

    res.status(200).json({
      success: true,
      data: templates,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Internal Server Error',
    });
  }
};

export const createTemplate = async (req, res) => {
  try {
    const template = await createTemplateService(req.body);

    res.status(201).json({
      success: true,
      message: 'Template created successfully',
      data: template,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Internal Server Error',
    });
  }
};

export const updateTemplate = async (req, res) => {
  try {
    const template = await updateTemplateService(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: 'Template updated successfully',
      data: template,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Internal Server Error',
    });
  }
};