import mongoose, {Schema} from 'mongoose';
import {IUser} from "./user-types";


export const UserSchema = new Schema({
    email: {type: String, required: true, unique: true},
    passwordHash: {type: String, required: true},
    role: {type: String, enum: ['user', 'admin'], default: 'user'},
    createdAt: {type: Date, default: Date.now},
});

export const User = mongoose.model('User', UserSchema);
