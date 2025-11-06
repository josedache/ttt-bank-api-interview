import rateLimit from 'express-rate-limit';

export const rateLimiter = rateLimit({
    windowMs: 1000 * 60,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: {message: 'Too many requests, please try again later.'},
});