import mongoose from "mongoose";
import {Account} from "./account-schema";
import {IAccountFundRequest, IAccountTransferRequest} from "./account-types";
import {HttpException} from "../../exceptions/http-exception";


export async function fund(request: IAccountFundRequest, userId: string,) {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const account = await Account.findById(request.accountId).session(session);

        if (!account) {
            throw new HttpException(404, {message: 'Account not found'});
        }

        if (account.owner.toString() !== userId) {
            throw new HttpException(403, {message: 'You do not own the source account'});
        }


        account.balance += request.amount;
        await account.save({session});

        await session.commitTransaction();
        await session.endSession();

        return account;
    } catch (err) {
        await session.abortTransaction();
        session.endSession();
        throw err;
    }
}

export async function transfer(request: IAccountTransferRequest, userId: string,) {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const from = await Account.findById(request.fromAccountId).session(session);
        const to = await Account.findById(request.toAccountId).session(session);

        if (!from || !to) {
            throw new HttpException(404, {message: 'Account not found'});
        }

        if (from.owner.toString() !== userId) {
            throw new HttpException(403, {message: 'You do not own the source account'});
        }

        if (from.balance < request.amount) {
            throw new HttpException(400, {message: 'Insufficient funds'});
        }

        from.balance -= request.amount;
        to.balance += request.amount;

        await from.save({session});
        await to.save({session});

        await session.commitTransaction();
        await session.endSession();

        return {from, to};
    } catch (err) {
        await session.abortTransaction();
        session.endSession();
        throw err;
    }
}