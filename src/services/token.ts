import jwt from 'jsonwebtoken';
import {v4 as uuidv4} from 'uuid';
import {ACCESS_TOKEN_EXP, JWT_ACCESS_SECRET, REFRESH_TOKEN_EXP_SECONDS} from "../constants/env";
import {redis} from "./redis";
import {HttpException} from "../exceptions/http-exception";

export function signAccessToken(payload: Record<string, any> = {}, options?: jwt.SignOptions): string {
    return jwt.sign(payload, JWT_ACCESS_SECRET, {expiresIn: ACCESS_TOKEN_EXP as any, ...options});
}


export async function verifyAccessToken(token: string) {
    const blacklisted = await redis.get(`blacklist:${token}`);
    if (blacklisted) {
        throw new HttpException(401, {message: 'Invalid or expired access token'});
    }

    try {
        return jwt.verify(token, JWT_ACCESS_SECRET)
    } catch {
        throw new HttpException(401, {message: 'Invalid or expired access token'});
    }
}

export async function createRefreshToken(userId: string): Promise<string> {
    const token = uuidv4();
    const key = `refresh:${token}`;
    await redis.set(key, userId, 'EX', REFRESH_TOKEN_EXP_SECONDS);
    return token;
}


export async function rotateRefreshToken(oldToken: string): Promise<{ newToken: string; userId: string } | null> {
    const key = `refresh:${oldToken}`;
    const userId = await redis.get(key);
    if (!userId) return null;
    await redis.del(key);
    const newToken = await createRefreshToken(userId);
    return {newToken, userId};
}

export async function revokeRefreshToken(token: string): Promise<void> {
    await redis.del(`refresh:${token}`);
}

export async function blacklistAccessToken(token: string, ttl = 1000 * 60 * 15): Promise<void> {
    await redis.set(`blacklist:${token}`, '1', 'EX', ttl);
}