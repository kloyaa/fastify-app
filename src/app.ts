import Fastify, { FastifyInstance } from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import { config } from './config/environment';
import { registerRoutes } from './routes';
import { errorHandler } from './middleware/error-handler';
import { requestLogger } from './middleware/request-logger';
import { logger } from './utils/logger';
import { swaggerOptions, swaggerUiOptions } from './config/swagger.config';

export const buildApp = async (): Promise<FastifyInstance> => {
    const app = Fastify({
        logger: false,
        trustProxy: true,
    });

    // Register middleware
    await app.register(helmet, {
        contentSecurityPolicy: config.env === 'production',
    });

    await app.register(cors, {
        origin: config.cors.origins,
        credentials: true,
    });

    await app.register(rateLimit, {
        max: config.rateLimit.max,
        timeWindow: config.rateLimit.timeWindow,
    });

    // Register Swagger
    if (config.env !== 'production') {
        await app.register(swagger, {
            ...swaggerOptions,
        });
        await app.register(swaggerUi, swaggerUiOptions);
    }

    // Global hooks
    app.addHook('onRequest', requestLogger);
    app.setErrorHandler(errorHandler);

    // Register routes
    await registerRoutes(app);

    // Graceful shutdown
    const gracefulShutdown = async (signal: string) => {
        logger.info(`Received ${signal}, shutting down gracefully...`);
        try {
            await app.close();
            process.exit(0);
        } catch (error) {
            logger.error('Error during shutdown:', error as any);
            process.exit(1);
        }
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

    return app;
};