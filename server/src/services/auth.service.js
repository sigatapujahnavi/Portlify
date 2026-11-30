//server/src/services/auth.service.js
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { sendOtpEmail, sendPasswordResetEmail} from './email.service.js';

import { 
    createUser,
    findUserByEmail,
    saveEmailVerification,
    findEmailVerification,
    deleteEmailVerification,
    incrementEmailVerificationAttempts,
    markEmailAsVerified,
    findPasswordReset,
    savePasswordReset,
    updatePasswordAndDeleteReset
 } from '../repositories/auth.repository.js';

 import {generateOtp, hashOtp, verifyOtp, } from '../utils/otp.util.js';

export const registerUserService = async (userData) => {
    const email = userData.email.toLowerCase();
    const existingUser = await findUserByEmail(email);

    if (existingUser) {
        const error = new Error('Email already exists');
        error.statusCode = 409;
        throw error;
    }

    const passwordHash = await bcrypt.hash(userData.password, 12);

  const user = await createUser({
    full_name: userData.full_name,
    email,
    password_hash: passwordHash,
  });

  const otp = generateOtp();
  const otpHash = hashOtp(otp);

  const now = new Date();

  await saveEmailVerification({
    user_id: user.id,
    otp_hash: otpHash,
    expires_at: new Date(now.getTime() + 10 * 60000),
    attempts: 0,
    last_sent_at: now, // 10 minutes from now
  });

  await sendOtpEmail(email, otp);

  return {
    id: user.id,
    full_name: user.full_name,
    email: user.email,
    created_at: user.created_at,
  };
};

export const verifyOtpService = async ({ email, otp }) => {
  const normalizedEmail = email.toLowerCase();

  const user = await findUserByEmail(normalizedEmail);

  if (!user) {
    const error = new Error('Invalid email or OTP');
    error.statusCode = 400;
    throw error;
  }

  if (user.email_verified_at) {
    const error = new Error('Email is already verified');
    error.statusCode = 409;
    throw error;
  }

  const verification = await findEmailVerification(user.id);

  if (!verification) {
    const error = new Error('OTP not found. Please request a new OTP');
    error.statusCode = 400;
    throw error;
  }

  if (verification.attempts >= 5) {
    const error = new Error('Maximum OTP attempts reached. Please request a new OTP');
    error.statusCode = 429;
    throw error;
  }

  if (new Date() > new Date(verification.expires_at)) {
    const error = new Error('OTP has expired. Please request a new OTP');
    error.statusCode = 400;
    throw error;
  }

  const isValid = verifyOtp(otp, verification.otp_hash);

  if (!isValid) {
    await incrementEmailVerificationAttempts(user.id);

    const error = new Error('Invalid OTP');
    error.statusCode = 400;
    throw error;
  }

  await markEmailAsVerified(user.id);
  await deleteEmailVerification(user.id);

  return {
    id: user.id,
    email: user.email,
    email_verified: true,
  };
};

export const loginUserService = async ({ email, password }) => {
  const normalizedEmail = email.toLowerCase();

  const user = await findUserByEmail(normalizedEmail);

  if (!user) {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    throw error;
  }

  if (!user.email_verified_at) {
    const error = new Error('Please verify your email before logging in');
    error.statusCode = 403;
    throw error;
  }

  const isPasswordValid = await bcrypt.compare(
    password,
    user.password_hash
  );

  if (!isPasswordValid) {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    throw error;
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );

  return {
    user: {
      id: user.id,
      full_name: user.full_name,
      email: user.email,
    },
    token,
  };
};

// Request password reset
export const forgotPasswordService = async ({ email }) => {
  const normalizedEmail = email.toLowerCase();

  const genericMessage =
    'If an account exists with this email, password reset instructions have been sent.';

  const user = await findUserByEmail(normalizedEmail);

  if (!user || !user.email_verified_at) {
    return { message: genericMessage };
  }

  const existingReset = await findPasswordReset(user.id);
  const now = new Date();

  // 60-second resend cooldown
  if (
    existingReset &&
    now.getTime() - new Date(existingReset.last_sent_at).getTime()
      < 60 * 1000
  ) {
    return { message: genericMessage };
  }

  // Generate a 6-digit OTP
  const otp = generateOtp();

  // Store only the hashed OTP
  const otpHash = hashOtp(otp);

  await savePasswordReset({
    user_id: user.id,
    token_hash: otpHash,
    attemopts: 0,
    expires_at: new Date(now.getTime() + 10 * 60 * 1000),
    last_sent_at: now,
  });

  try {
    await sendPasswordResetEmail(normalizedEmail, otp);
  } catch (error) {
    console.error('Password reset email failed:', error.message);
  }

  return { message: genericMessage };
};


// Reset password
export const resetPasswordService = async ({
  email,
  otp,
  new_password,
}) => {
  const normalizedEmail = email.toLowerCase();

  const user = await findUserByEmail(normalizedEmail);

  if (!user || !user.email_verified_at) {
    const error = new Error('Invalid or expired OTP');
    error.statusCode = 400;
    throw error;
  }

  const resetRecord = await findPasswordReset(user.id);

  if (!resetRecord) {
    const error = new Error('Invalid or expired OTP');
    error.statusCode = 400;
    throw error;
  }

  if (new Date() > new Date(resetRecord.expires_at)) {
    const error = new Error('OTP has expired. Please request a new OTP');
    error.statusCode = 400;
    throw error;
  }

  // Maximum 5 incorrect attempts
  if (resetRecord.attempts >= 5) {
    const error = new Error('Maximum OTP attempts reached. Please request a new OTP');
    error.statusCode = 429;
    throw error;
  }

  const isValidOtp = verifyOtp(otp, resetRecord.token_hash);

  if (!isValidOtp) {
    await incrementPasswordResetAttempts(user.id);

    const error = new Error('Invalid OTP');
    error.statusCode = 400;
    throw error;
  }

  const passwordHash = await bcrypt.hash(new_password, 12);

  await updatePasswordAndDeleteReset(user.id, passwordHash);

  return {
    email: user.email,
    password_reset: true,
  };
};