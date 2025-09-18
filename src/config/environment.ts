import dotenv from 'dotenv';
import Joi from 'joi';

dotenv.config();

const envSchema = Joi.object({
    NODE_ENV: Joi.string()
        .valid('development', 'test', 'production')
        .default('development'),
    PORT: Joi.number().default(3000),
    HOST: Joi.string().default('0.0.0.0'),
    MONGODB_URI: Joi.string().required(),
    MONGODB_TEST_URI: Joi.string(),
    JWT_ACCESS_SECRET: Joi.string().min(32).required(),
    JWT_REFRESH_SECRET: Joi.string().min(32).required(),
    JWT_ACCESS_EXPIRY: Joi.string().default('15m'),
    JWT_REFRESH_EXPIRY: Joi.string().default('7d'),
    BCRYPT_ROUNDS: Joi.number().default(10),
    RATE_LIMIT_MAX: Joi.number().default(100),
    RATE_LIMIT_TIMEWINDOW: Joi.string().default('15m'),
    CORS_ORIGINS: Joi.string().default('http://localhost:3000'),
    LOG_LEVEL: Joi.string()
        .valid('fatal', 'error', 'warn', 'info', 'debug', 'trace')
        .default('info'),
}).unknown();

const { error, value: envVars } = envSchema.validate(process.env);

if (error) {
    throw new Error(`Environment validation error: ${error.message}`);
}

export const config = {
    env: envVars.NODE_ENV as string,
    port: envVars.PORT as number,
    host: envVars.HOST as string,
    mongodb: {
        uri:
            envVars.NODE_ENV === 'test'
                ? (envVars.MONGODB_TEST_URI as string)
                : (envVars.MONGODB_URI as string),
    },
    jwt: {
        accessSecret: envVars.JWT_ACCESS_SECRET as string,
        refreshSecret: envVars.JWT_REFRESH_SECRET as string,
        accessExpiry: envVars.JWT_ACCESS_EXPIRY as string,
        refreshExpiry: envVars.JWT_REFRESH_EXPIRY as string,
    },
    bcrypt: {
        rounds: envVars.BCRYPT_ROUNDS as number,
    },
    rateLimit: {
        max: envVars.RATE_LIMIT_MAX as number,
        timeWindow: envVars.RATE_LIMIT_TIMEWINDOW as string,
    },
    cors: {
        origins: (envVars.CORS_ORIGINS as string).split(','),
    },
    logging: {
        level: envVars.LOG_LEVEL as string,
    },
};