//Portlify/server/src/utils/otp.util.js
import crypto from 'crypto';

export const generateOtp = () => {
  return crypto.randomInt(100000, 1000000).toString();
};

export const hashOtp = (otp) => {
  if (!process.env.OTP_HASH_SECRET) {
    throw new Error('OTP_HASH_SECRET is not configured');
  }

  return crypto
    .createHmac('sha256', process.env.OTP_HASH_SECRET)
    .update(otp)
    .digest('hex');
};

export const verifyOtp = (otp, storedHash) => {
  const generatedHash = hashOtp(otp);

  const generatedBuffer = Buffer.from(generatedHash, 'hex');
  const storedBuffer = Buffer.from(storedHash, 'hex');

  return (
    storedBuffer.length === generatedBuffer.length &&
    crypto.timingSafeEqual(generatedBuffer, storedBuffer)
  );
};