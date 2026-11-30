
//server/src/repositories/resume.repository.js
import { Resume } from '../models/index.js';

export const saveResume = async (resumeData) => {
  return await Resume.upsert(resumeData);
};

export const findResumeByUserId = async (userId) => {
  return await Resume.findOne({
    where: { user_id: userId },
  });
};

export const deleteResumeByUserId = async (userId) => {
  return await Resume.destroy({
    where: { user_id: userId },
  });
};