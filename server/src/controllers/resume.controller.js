//server/src/controllers/resume.controller.js

import { uploadResumeService } from '../services/resume.service.js';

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
