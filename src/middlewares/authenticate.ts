import {Request, Response, NextFunction} from 'express';
import {verifyAccessToken} from "../services/token";

export async function authenticate(req: Request, res: Response, next: NextFunction) {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({message: 'Missing Authorization header'});
    const token = auth.split(' ')[1];
    const payload = await verifyAccessToken(token) as { id: string; role: string };
    req.user = {id: payload.id, role: payload.role};
    next();

}