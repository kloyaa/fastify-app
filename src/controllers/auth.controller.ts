import { FastifyReply, FastifyRequest } from 'fastify';
import { authService } from '../services/auth.service';
import {
    ILoginRequest,
    IRegisterRequest,
    IRefreshTokenRequest,
} from '../types/auth.types';
import {
    loginSchema,
    registerSchema,
    refreshTokenSchema,
} from '../utils/validators';

export class AuthController {
    async register(
        request: FastifyRequest<{ Body: IRegisterRequest }>,
        reply: FastifyReply
    ): Promise<void> {
        try {
            console.log('request.body', request.body);
            const { error } = registerSchema.validate(request.body);
            if (error) {
                console.log('error', error);
                return reply.code(400).send({ error: error.details[0]?.message });
            }

            const result = await authService.register(request.body);
            return reply.code(201).send(result);
        } catch (error: any) {
            return reply.code(400).send({ error: error.message });
        }
    }

    async login(
        request: FastifyRequest<{ Body: ILoginRequest }>,
        reply: FastifyReply
    ): Promise<void> {
        try {
            const { error } = loginSchema.validate(request.body);
            if (error) {
                return reply.code(400).send({ error: error.details[0]?.message });
            }

            const result = await authService.login(request.body);
            return reply.code(200).send(result);
        } catch (error: any) {
            return reply.code(401).send({ error: error.message });
        }
    }

    async refreshToken(
        request: FastifyRequest<{ Body: IRefreshTokenRequest }>,
        reply: FastifyReply
    ): Promise<void> {
        try {
            const { error } = refreshTokenSchema.validate(request.body);
            if (error) {
                return reply.code(400).send({ error: error.details[0]?.message });
            }

            const tokens = await authService.refreshTokens(request.body.refreshToken);
            return reply.code(200).send({ tokens });
        } catch (error: any) {
            return reply.code(401).send({ error: error.message });
        }
    }

    async logout(
        request: FastifyRequest<{ Body: IRefreshTokenRequest }>,
        reply: FastifyReply
    ): Promise<void> {
        try {
            const { error } = refreshTokenSchema.validate(request.body);
            if (error) {
                return reply.code(400).send({ error: error.details[0]?.message });
            }

            await authService.logout(request.body.refreshToken);
            return reply.code(200).send({ message: 'Logged out successfully' });
        } catch (error: any) {
            return reply.code(400).send({ error: error.message });
        }
    }

    async me(request: FastifyRequest, reply: FastifyReply): Promise<void> {
        return reply.code(200).send({ user: request.user });
    }
}

export const authController = new AuthController();