import { FastifyReply, FastifyRequest } from 'fastify';
import { logger } from '../utils/logger';

export const requestLogger = async (
    request: FastifyRequest,
    reply: FastifyReply
): Promise<void> => {
    const start = Date.now();

    reply.then(
        () => {
            const responseTime = Date.now() - start;
            logger.info({
                method: request.method,
                url: request.url,
                statusCode: reply.statusCode,
                responseTime: `${responseTime}ms`,
            });
        },
        (error) => {
            const responseTime = Date.now() - start;
            logger.error({
                method: request.method,
                url: request.url,
                statusCode: reply.statusCode,
                responseTime: `${responseTime}ms`,
                error: error.message,
            });
        }
    );
};