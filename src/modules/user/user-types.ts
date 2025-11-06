import {Document} from 'mongoose';

export interface IUser extends Document {
    email: string;
    passwordHash: string;
    role: 'user' | 'admin';
    createdAt: Date;
}

export interface IUserSigninRequest {
    email: string;
    password: string;
}

export interface IUserSignupRequest {
    email: string;
    password: string;
    role: 'user' | 'admin';
}

export interface IUserRefreshTokenRequest {
    token: string;
}