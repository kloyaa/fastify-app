import { FastifySwaggerUiOptions } from '@fastify/swagger-ui';
import { config } from './environment';

export const swaggerOptions: any = {
    swagger: {
        info: {
            title: 'Fastify Boilerplate API',
            description: 'Production-ready Fastify API with TypeScript, MongoDB, JWT, and RBAC',
            version: '1.0.0',
        },
        host: `${config.host}:${config.port}`,
        schemes: ['http', 'https'],
        consumes: ['application/json'],
        produces: ['application/json'],
        tags: [
            { name: 'Health', description: 'Health check endpoints' },
            { name: 'Auth', description: 'Authentication endpoints' },
            { name: 'Users', description: 'User management endpoints' },
        ],
        securityDefinitions: {
            bearerAuth: {
                type: 'apiKey',
                name: 'Authorization',
                in: 'header',
                description: 'Enter the token with the `Bearer ` prefix',
            },
        },
    },
};

export const swaggerUiOptions: FastifySwaggerUiOptions = {
    routePrefix: '/documentation',
    uiConfig: {
        docExpansion: 'list',
        deepLinking: true,
        tryItOutEnabled: true,
    },
    // staticCSP: true,
    // transformSpecificationClone: true,
};