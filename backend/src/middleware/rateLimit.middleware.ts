import { rateLimit } from 'express-rate-limit';

export const loginLimiter = rateLimit({
    windowMs : 10 * 60 * 1000,
    max : 10,
    standardHeaders : true,
    legacyHeaders : false,
    message: {
        success: false,
        message: 'Too many login attempts. Please try again after 10 minutes.'
    }
});

export const otpSendLimiter = rateLimit({
    windowMs : 10 * 60 * 1000,
    max : 3,
    standardHeaders : true,
    legacyHeaders : false,
    message: {
        success: false,
        message: 'Too many OTP attempts. Please try again after 10 minutes.'
    }
});

export const otpVerifyLimiter = rateLimit({
    windowMs : 10 * 60 * 1000,
    max : 5,
    standardHeaders : true,
    legacyHeaders : false,
    message: {
        success: false,
        message: 'Too many OTP Verification attempts. Please try again after 10 minutes.'
    }
});