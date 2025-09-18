import { FastifyInstance } from 'fastify';
import { authController } from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth.middleware';

export const authRoutes = async (
    fastify: FastifyInstance
): Promise<void> => {
    fastify.post('/register', authController.register);
    fastify.post('/login', authController.login);
    fastify.post('/refresh', authController.refreshToken);
    fastify.post('/logout', authController.logout);
    fastify.get('/me', { preHandler: authenticate }, authController.me);
};