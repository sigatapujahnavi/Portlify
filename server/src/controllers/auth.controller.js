//Portlify/server/src/controllers/auth.controller.js
import {registerUserService} from '../services/auth.service.js';
import {
  verifyOtpService, 
  loginUserService,
  forgotPasswordService,
  resetPasswordService
} 
  from '../services/auth.service.js';

export const registerUser = async (req, res) => {
  try {
    const user = await registerUserService(req.body);
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: user,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Internal Server Error',
    });
  }
};

export const verifyOtp = async (req, res) => {
  try {
    const result = await verifyOtpService(req.body);

    res.status(200).json({
      success: true,
      message: 'Email verified successfully',
      data: result,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Internal Server Error',
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const result = await loginUserService(req.body);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: result,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Internal Server Error',
    });
  }
};
// Forgot password controller
export const forgotPassword = async (req, res) => {
  try {
    const result = await forgotPasswordService(req.body);

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Internal Server Error',
    });
  }
};


// Reset password controller
export const resetPassword = async (req, res) => {
  try {
    const result = await resetPasswordService(req.body);

    res.status(200).json({
      success: true,
      message: 'Password reset successfully',
      data: result,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Internal Server Error',
    });
  }
};
