export const PORT = process.env.PORT || 4000;
export const MONGODB_URI = process.env.MONGODB_URI as string;
export const REDIS_URL = process.env.REDIS_URL as string;
export const JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || 'change-me';
export const ACCESS_TOKEN_EXP = process.env.ACCESS_TOKEN_EXP || '15m';
export const REFRESH_TOKEN_EXP_SECONDS = parseInt(process.env.REFRESH_TOKEN_EXP_SECONDS || '604800', 10);