import jwt from 'jsonwebtoken';
import { config } from '../config/environment';
import { ITokenPayload } from '../types/auth.types';
import { RefreshToken } from '../models/refresh-token.model';
import { logger } from '../utils/logger';

export class TokenService {
    generateAccessToken(payload: ITokenPayload): string {
        return jwt.sign(payload, config.jwt.accessSecret, {
            expiresIn: config.jwt.accessExpiry as any,
            issuer: 'fastify-boilerplate',
            algorithm: 'HS256',
        });
    }

    generateRefreshToken(payload: ITokenPayload): string {
        return jwt.sign(payload, config.jwt.refreshSecret, {
            expiresIn: config.jwt.refreshExpiry as any,
            issuer: 'fastify-boilerplate',
            algorithm: 'HS256',
        });
    }

    verifyAccessToken(token: string): ITokenPayload {
        try {
            return jwt.verify(token, config.jwt.accessSecret) as ITokenPayload;
        } catch (error) {
            logger.error('Access token verification failed:', error as any);
            throw new Error('Invalid access token');
        }
    }

    verifyRefreshToken(token: string): ITokenPayload {
        try {
            return jwt.verify(token, config.jwt.refreshSecret) as ITokenPayload;
        } catch (error) {
            logger.error('Refresh token verification failed:', error as any);
            throw new Error('Invalid refresh token');
        }
    }

    async saveRefreshToken(token: string, userId: string): Promise<void> {
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

        await RefreshToken.create({
            token,
            userId,
            expiresAt,
        });
    }

    async validateRefreshToken(token: string): Promise<boolean> {
        const storedToken = await RefreshToken.findOne({ token });
        return !!storedToken;
    }

    async revokeRefreshToken(token: string): Promise<void> {
        await RefreshToken.deleteOne({ token });
    }

    async revokeAllUserTokens(userId: string): Promise<void> {
        await RefreshToken.deleteMany({ userId });
    }
}

export const tokenService = new TokenService();