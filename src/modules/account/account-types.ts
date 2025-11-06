import {Types} from "mongoose";

export interface IAccount extends Document {
    owner: Types.ObjectId;
    name: string;
    balance: number;
    currency: string;
    createdAt: Date;
}


export interface IAccountTransferRequest {
    fromAccountId: string;
    toAccountId: string;
    amount: number;
}

export interface IAccountFundRequest {
    accountId: string
    amount: number;
}