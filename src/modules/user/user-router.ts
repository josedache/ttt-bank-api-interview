import express from "express";
import {getAll, getProfile, logout, refreshToken, signin, signup} from "./user-service";
import {IUserRefreshTokenRequest, IUserSigninRequest, IUserSignupRequest} from "./user-types";
import {HttpException} from "../../exceptions/http-exception";
import {authenticate} from "../../middlewares/authenticate";
import {authorizeRole} from "../../middlewares/authorize-role";

const router = express.Router()

router.post("/signup", async (req, res) => {
    const dto: IUserSignupRequest = req.body;

    if (!dto.email) {
        throw new HttpException(400, {message: 'Email is required'})
    }

    if (!dto.password) {
        throw new HttpException(400, {message: 'Password is required'})
    }

    if (dto.role && !['admin', 'user'].includes(dto.role)) {
        throw new HttpException(400, {message: 'Role should be either "admin" or "user"'})
    }

    const result = await signup(dto)

    return res.json({
        message: 'User sign up successfully',
        data: {userId: result.user._id, accountId: result.account._id}
    })
})


router.post("/signin", async (req, res) => {
    const dto: IUserSigninRequest = req.body;

    if (!dto.email) {
        throw new HttpException(400, {message: 'Email is required'})
    }

    if (!dto.password) {
        throw new HttpException(400, {message: 'Password is required'})
    }

    const result = await signin(dto)

    return res.json({message: 'User sign in successfully', data: result})
})


router.post("/refresh", async (req, res) => {
    const dto: IUserRefreshTokenRequest = req.body;

    if (!dto.token) {
        throw new HttpException(400, {message: 'Refresh token is required'})
    }

    const result = await refreshToken(dto)

    return res.json({message: 'Access token refreshed', data: result})
})


router.post('/logout', async (req, res) => {
    const dto: IUserRefreshTokenRequest = req.body;

    if (!dto.token) {
        throw new HttpException(400, {message: 'Refresh token is required'})
    }

    const authHeader = req.headers.authorization;
    if (!authHeader) throw new HttpException(401, {message: 'Unauthorized'})

    const accessToken = authHeader.split(' ')[1];


    await logout(dto, accessToken);
    res.json({message: 'Logged out successfully'});
});


router.get('/me', authenticate, async (req, res) => {
    const result = await getProfile(req.user!.id);
    return res.json({message: 'User data', data: result})
});


router.get('/', authenticate, authorizeRole('admin'), async (req, res) => {
    const users = await getAll()
    res.json({data: users});
});


export default router;