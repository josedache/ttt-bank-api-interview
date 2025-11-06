import 'services/mongoose'
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import {exception} from "./middlewares/exception";
import {PORT} from "./constants/env";
import userRouter from "./modules/user/user-router";
import accountRouter from "./modules/account/account-router";
import {rateLimiter} from "./middlewares/rate-limiter";

const app = express();
app.use(express.json());
app.use(helmet());
app.use(morgan('dev'));
app.use(rateLimiter)

app.get('/api/v1', (_req, res) => res.json({ok: true, version: '1.0.0'}));

app.use('/api/v1/users', userRouter)
app.use('/api/v1/accounts', accountRouter)

app.use(exception)

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
