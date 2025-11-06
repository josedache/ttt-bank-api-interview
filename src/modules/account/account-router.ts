import express from "express";
import {authenticate} from "../../middlewares/authenticate";
import {IAccountFundRequest, IAccountTransferRequest} from "./account-types";
import {HttpException} from "../../exceptions/http-exception";
import {fund, transfer} from "./account-service";

const router = express.Router()


router.post('/fund', authenticate, async (req, res) => {
    const dto: IAccountFundRequest = req.body;

    if (!dto.accountId) throw new HttpException(400, {message: 'From account id is required'});
    if (!dto.amount) throw new HttpException(400, {message: 'Amount is required'});
    if (dto.amount <= 0) throw new HttpException(400, {message: 'Amount must be positive'});

    const account = await fund(dto, req.user!.id);
    return res.json({
        message: 'Account funded successfully',
        data: {id: account._id, balance: account.balance}
    })
});

router.post('/transfer', authenticate, async (req, res) => {
    const dto: IAccountTransferRequest = req.body;

    if (!dto.fromAccountId) throw new HttpException(400, {message: 'From account id is required'});
    if (!dto.toAccountId) throw new HttpException(400, {message: 'To account id is required'});
    if (!dto.amount) throw new HttpException(400, {message: 'Amount is required'});
    if (dto.amount <= 0) throw new HttpException(400, {message: 'Amount must be positive'});

    const {from, to} = await transfer(dto, req.user!.id);
    return res.json({
        message: 'Transfer initiated successfully',
        data: {from: {id: from._id, balance: from.balance}, to: {id: to._id}}
    })
});

export default router;