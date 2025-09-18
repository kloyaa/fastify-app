import { FastifyInstance } from 'fastify';
import { userController } from '../controllers/user.controller';
import { authenticate } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { UserRole } from '../types/user.types';

export const userRoutes = async (
    fastify: FastifyInstance
): Promise<void> => {
    // All routes require authentication
    fastify.addHook('preHandler', authenticate);

    // Admin-only routes
    fastify.get(
        '/',
        { preHandler: requireRole(UserRole.ADMIN) },
        userController.getAllUsers
    );

    fastify.delete(
        '/:id',
        { preHandler: requireRole(UserRole.ADMIN) },
        userController.deleteUser as any
    );

    // Routes accessible by all authenticated users
    fastify.get('/:id', userController.getUserById);
    fastify.put('/:id', userController.updateUser);
};