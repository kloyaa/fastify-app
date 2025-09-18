import { FastifyInstance } from 'fastify';
import { healthController } from '../controllers/health.controller';

const healthSchema = {
    description: 'Health check endpoint',
    tags: ['Health'],
    response: {
        200: {
            description: 'Service is healthy',
            type: 'object',
            properties: {
                uptime: { type: 'number' },
                message: { type: 'string' },
                timestamp: { type: 'number' },
                environment: { type: 'string' },
                database: { type: 'string' }
            }
        },
        503: {
            description: 'Service is unhealthy',
            type: 'object',
            properties: {
                uptime: { type: 'number' },
                message: { type: 'string' },
                timestamp: { type: 'number' },
                environment: { type: 'string' },
                database: { type: 'string' }
            }
        }
    }
};

export const healthRoutes = async (
    fastify: FastifyInstance
): Promise<void> => {
    fastify.get('/', { schema: healthSchema }, healthController.check);
};