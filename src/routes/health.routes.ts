import { FastifyInstance } from 'fastify';
import { healthController } from '../controllers/health.controller';

export const healthRoutes = async (
    fastify: FastifyInstance
): Promise<void> => {
    fastify.get('/', healthController.check);
};