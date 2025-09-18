import { FastifyReply, FastifyRequest } from 'fastify';
import mongoose from 'mongoose';
import { config } from '../config/environment';

export class HealthController {
    async check(request: FastifyRequest, reply: FastifyReply): Promise<void> {
        const healthcheck = {
            uptime: process.uptime(),
            message: 'OK',
            timestamp: Date.now(),
            environment: config.env,
            database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
        };

        try {
            return reply.code(200).send(healthcheck);
        } catch (error: any) {
            healthcheck.message = error.message;
            return reply.code(503).send(healthcheck);
        }
    }
}

export const healthController = new HealthController();