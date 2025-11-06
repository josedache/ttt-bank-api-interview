import {User} from "./user-schema";
import {IUserRefreshTokenRequest, IUserSigninRequest, IUserSignupRequest} from "./user-types";
import bcrypt from 'bcrypt'
import {HttpException} from "../../exceptions/http-exception";
import {Account} from "../account/account-schema";
import {
    blacklistAccessToken,
    createRefreshToken,
    revokeRefreshToken,
    rotateRefreshToken,
    signAccessToken
} from "../../services/token";
import {ACCESS_TOKEN_EXP} from "../../constants/env";

export async function signup(request: IUserSignupRequest) {
    const existing = await User.findOne({email: request.email});
    if (existing) throw new HttpException(409, {message: 'Email already registered'});

    const passwordHash = await bcrypt.hash(request.password, 10);
    const user = await User.create({
        email: request.email,
        passwordHash,
        role: request.role === 'admin' ? 'admin' : 'user'
    });

    const account = await Account.create({owner: user._id, balance: 0, name: 'Main'});

    return {user, account}
}

export async function signin(request: IUserSigninRequest) {
    const user = await User.findOne({email: request.email});
    if (!user) throw new HttpException(400, {message: 'Invalid credentials'});

    const ok = await bcrypt.compare(request.password, user.passwordHash);
    if (!ok) throw new HttpException(401, {message: 'Invalid credentials'});

    const accessToken = signAccessToken({id: user._id.toString(), role: user.role});
    const refreshToken = await createRefreshToken(user._id.toString());

    return {userId: user._id, accessToken, refreshToken, expiresIn: ACCESS_TOKEN_EXP}
}

export async function refreshToken(request: IUserRefreshTokenRequest) {
    const data = await rotateRefreshToken(request.token);
    if (!data) throw new HttpException(401, {message: 'Invalid or expired refresh token'});

    const user = await User.findById(data.userId);
    if (!user) throw new HttpException(401, {message: 'User not found'});

    const accessToken = signAccessToken({id: user._id.toString(), role: user.role});

    return {user, accessToken, refreshToken: data.newToken, expiresIn: ACCESS_TOKEN_EXP}
}


export async function logout(request: IUserRefreshTokenRequest, accessToken: string) {
    await Promise.all([blacklistAccessToken(accessToken), revokeRefreshToken(request.token)])
}


export async function getAll() {
    return User.find().select('-passwordHash');
}

export async function getProfile(id: string) {
    const user = await User.findById(id).select('-passwordHash');
    const accounts = await Account.find({owner: user!._id});
    return {user, accounts}
}