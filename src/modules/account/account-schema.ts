import mongoose, {Schema} from "mongoose";
import {IAccount} from "./account-types";

const AccountSchema = new Schema<IAccount>({
    owner: {type: Schema.Types.ObjectId, ref: 'User', required: true},
    name: {type: String, default: 'Main Account'},
    balance: {type: Number, default: 0},
    currency: {type: String, default: 'NGN'},
    createdAt: {type: Date, default: Date.now},
});


export const Account = mongoose.model<IAccount>('Account', AccountSchema);
