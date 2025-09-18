import { buildApp } from './app';
import { connectDatabase } from './config/database.config';
import { config } from './config/environment';
import { logger } from './utils/logger';

const start = async () => {
    try {
        // Connect to database
        await connectDatabase();

        // Build Fastify app
        const app = await buildApp();

        // Debug: Log all registered routes in development
        if (config.env === 'development') {
            const routes = app.printRoutes({ commonPrefix: false, includeMeta: false, includeHooks: false });
            logger.debug('Registered routes:\n' + routes);
        }
        // Start server
        await app.listen({
            port: config.port,
            host: config.host,
        });

        logger.info(
            `Server running at http://${config.host}:${config.port} in ${config.env} mode`
        );

        if (config.env !== 'production') {
            logger.info(
                `API Documentation available at http://${config.host}:${config.port}/documentation`
            );
        }
    } catch (error) {
        logger.error('Failed to start server:', error as any);
        process.exit(1);
    }
};

start();