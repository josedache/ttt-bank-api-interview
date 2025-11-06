export class HttpException extends Error {
    statusCode: number;
    cause: Error;


    constructor(statusCode: number, options?: HttpExceptionOptions) {
        super(options?.message || 'HTTP error');
        this.statusCode = statusCode;
        this.cause = options?.cause || this;
        this.name = this.constructor.name;
    }

    initCause(cause: Error) {
        this.cause = cause;
    }
}

export interface HttpExceptionOptions {
    message?: string,
    cause?: Error
}
