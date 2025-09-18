import { FastifySwaggerUiOptions } from '@fastify/swagger-ui';

export const swaggerOptions = {
    routePrefix: '/documentation',
    exposeRoute: true,
    swagger: {
        info: {
            title: 'Fastify App',
            description: 'Fastify API documentation',
            version: '1.0.0',
        },
        externalDocs: {
            url: 'https://swagger.io',
            description: 'Find more info here',
        },
        host: 'localhost:3000',
        schemes: ['http'],
        consumes: ['application/json'],
        produces: ['application/json'],
    },
};

export const swaggerUiOptions: FastifySwaggerUiOptions = {
    routePrefix: '/documentation',
    uiConfig: {
        docExpansion: 'list',
        deepLinking: true,
        tryItOutEnabled: true,
    },
    staticCSP: true,
    transformSpecificationClone: true,
};