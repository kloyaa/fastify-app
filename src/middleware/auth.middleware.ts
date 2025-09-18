import { FastifyReply, FastifyRequest } from 'fastify';
import { tokenService } from '../services/token.service';
import { logger } from '../utils/logger';

export const authenticate = async (
    request: FastifyRequest,
    reply: FastifyReply
): Promise<void> => {
    try {
        const authHeader = request.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return reply.code(401).send({ error: 'Missing or invalid authorization header' });
        }

        const token = authHeader.substring(7);
        const payload = tokenService.verifyAccessToken(token);

        request.user = {
            id: payload.id,
            email: payload.email,
            role: payload.role,
        };
    } catch (error) {
        logger.error('Authentication failed:', error as any);
        return reply.code(401).send({ error: 'Invalid or expired token' });
    }
};