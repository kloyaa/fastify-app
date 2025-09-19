import { FastifyInstance } from 'fastify';
import { authController } from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth.middleware';
import { refreshSchema, meSchema, registerSchema, loginSchema } from '@/schemas/auth.schema';




export const authRoutes = async (
    fastify: FastifyInstance
): Promise<void> => {
    fastify.post('/register', { schema: registerSchema }, authController.register);
    fastify.post('/login', { schema: loginSchema }, authController.login);
    fastify.post('/refresh', { schema: refreshSchema }, authController.refreshToken);
    fastify.post('/logout', authController.logout);
    fastify.get('/me', {
        preHandler: authenticate,
        schema: meSchema
    }, authController.me);
};