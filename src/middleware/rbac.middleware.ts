import { FastifyReply, FastifyRequest } from 'fastify';
import { UserRole } from '../types/user.types';
import { logger } from '../utils/logger';

// Role hierarchy: admin has all permissions
const roleHierarchy: Record<string, number> = {
    [UserRole.BASIC]: 1,
    [UserRole.ADMIN]: 10,
};

export const authorize = (requiredRoles: UserRole[]) => {
    return async (
        request: FastifyRequest,
        reply: FastifyReply
    ): Promise<void> => {
        if (!request.user) {
            return reply.code(401).send({ error: 'User not authenticated' });
        }

        const userRole = request.user.role as UserRole;
        const userRoleLevel = roleHierarchy[userRole] || 0;

        // Check if user has any of the required roles or higher
        const hasPermission = requiredRoles.some(
            (role) => userRoleLevel >= (roleHierarchy[role] || 0)
        );

        if (!hasPermission) {
            logger.warn(
                `Access denied for user ${request.user.email} with role ${userRole}`
            );
            return reply.code(403).send({ error: 'Insufficient permissions' });
        }
    };
};

// Helper function for easy role addition
export const requireRole = (...roles: UserRole[]) => authorize(roles);