import { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import { logger } from '../utils/logger';
import { config } from '../config/environment';

export const errorHandler = (
    error: FastifyError,
    request: FastifyRequest,
    reply: FastifyReply
): void => {
    logger.error({
        err: error,
        request: {
            method: request.method,
            url: request.url,
            headers: request.headers,
            body: request.body,
        },
    });

    const statusCode = error.statusCode || 500;
    const message = error.message || 'Internal Server Error';

    const response: any = {
        error: true,
        message,
    };

    if (config.env === 'development') {
        response.stack = error.stack;
    }

    reply.code(statusCode).send(response);
};