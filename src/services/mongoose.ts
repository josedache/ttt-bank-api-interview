import mongoose from "mongoose";
import {MONGODB_URI} from "../constants/env";

mongoose.connect(MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((err) => {
        console.error('MongoDB connection error', err);
        process.exit(1);
    });