import {NextFunction, Request, Response} from "express";
import {HttpException} from "../exceptions/http-exception";

export function exception(error: Error, req: Request, res: Response, next: NextFunction) {
    if (res.headersSent) {
        return next(error);
    }

    if (error instanceof HttpException) {
        const body = {
            message: error.message,
            status: error.statusCode,
        };
        res.status(body.status).json(body);
    } else {
        console.error(error);
        const body = {
            message: "Internal Server Error",
            status: 500,
        };
        res.status(body.status).json(body);
    }

}