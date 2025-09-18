import pino from 'pino';
import { config } from '../config/environment';

const isDevelopment = config.env === 'development';

export const logger = pino({
    level: config.logging.level,
    transport: isDevelopment
        ? {
            target: 'pino-pretty',
            options: {
                colorize: true,
                translateTime: 'yyyy-mm-dd HH:MM:ss',
                ignore: 'pid,hostname',
            },
        }
        : undefined,
    serializers: {
        req: (req) => ({
            method: req.method,
            url: req.url,
            headers: req.headers,
            hostname: req.hostname,
            remoteAddress: req.ip,
        }),
        res: (res) => ({
            statusCode: res.statusCode,
        }),
    },
    timestamp: pino.stdTimeFunctions.isoTime,
});