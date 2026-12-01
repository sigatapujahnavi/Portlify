//server/src/controllers/resume.controller.js

import { uploadResumeService } from '../services/resume.service.js';
import { findResumeByUserId } from '../repositories/resume.repository.js';

export const uploadResumeController = async (req, res) => {
  try {
    const result = await uploadResumeService(req.user.id, req.file);

    res.status(201).json({
      success: true,
      message: 'Resume uploaded and processed successfully',
      data: result,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Internal Server Error',
    });
  }
};

export const getResumeController = async (req, res) => {
  try {
    const resume = await findResumeByUserId(req.user.id);

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Resume retrieved successfully',
      data: resume.parsed_data,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve resume',
    });
  }
};
