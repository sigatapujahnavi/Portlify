//portlify/server/src/repositories/auth.repository.js
import { User, EmailVerification,PasswordReset } from '../models/index.js';
import sequelize from '../config/database.js';

export const createUser = async (userData) => {
  return await User.create(userData);
};

export const findUserByEmail = async (email) => {
  return await User.findOne({
    where: { email },
  });
};

// Save or update OTP verification record
export const saveEmailVerification = async (verificationData) => {
  return await EmailVerification.upsert(verificationData);
};

// Find OTP record using user ID
export const findEmailVerification = async (userId) => {
  return await EmailVerification.findOne({
    where: { user_id: userId },
  });
};

// Delete OTP record
export const deleteEmailVerification = async (userId) => {
  return await EmailVerification.destroy({
    where: { user_id: userId },
  });
};

// Increment failed OTP verification attempts
export const incrementEmailVerificationAttempts = async (userId) => {
  return await EmailVerification.increment('attempts', {
    where: { user_id: userId },
  });
};

// Mark user's email as verified
export const markEmailAsVerified = async (userId) => {
  return await User.update(
    { email_verified_at: new Date() },
    { where: { id: userId } }
  );
};
// Find password reset record
export const findPasswordReset = async (userId) => {
  return await PasswordReset.findOne({
    where: { user_id: userId },
  });
};

// Save or update password reset record
export const savePasswordReset = async (resetData) => {
  return await PasswordReset.upsert(resetData);
};

// Update password and consume reset token atomically
export const updatePasswordAndDeleteReset = async (
  userId,
  passwordHash
) => {
  return await sequelize.transaction(async (transaction) => {
    await User.update(
      { password_hash: passwordHash },
      {
        where: { id: userId },
        transaction,
      }
    );

    await PasswordReset.destroy({
      where: { user_id: userId },
      transaction,
    });
  });
};
export const incrementPasswordResetAttempts = async (userId) => {
  return await PasswordReset.increment('attempts', {
    where: { user_id: userId },
  });
};