import { User } from '../models/user.model';
import { tokenService } from './token.service';
import { hashPassword, comparePassword } from '../utils/hash';
import {
    ILoginRequest,
    IRegisterRequest,
    IAuthResponse,
    ITokenPayload,
} from '../types/auth.types';
import { logger } from '../utils/logger';

export class AuthService {
    async register(data: IRegisterRequest): Promise<IAuthResponse> {
        const existingUser = await User.findOne({ email: data.email });
        if (existingUser) {
            throw new Error('User already exists');
        }

        const hashedPassword = await hashPassword(data.password);
        const user = await User.create({
            email: data.email,
            password: hashedPassword,
            username: data.username,
        });

        const tokenPayload: ITokenPayload = {
            id: user._id.toString(),
            email: user.email,
            role: user.role,
        };

        const accessToken = tokenService.generateAccessToken(tokenPayload);
        const refreshToken = tokenService.generateRefreshToken(tokenPayload);

        await tokenService.saveRefreshToken(refreshToken, user._id.toString());

        logger.info(`User registered: ${user.email}`);

        return {
            user: {
                id: user._id.toString(),
                email: user.email,
                username: user.username,
                role: user.role,
            },
            tokens: {
                accessToken,
                refreshToken,
            },
        };
    }

    async login(data: ILoginRequest): Promise<IAuthResponse> {
        const user = await User.findOne({ email: data.email });
        if (!user) {
            throw new Error('Invalid credentials');
        }

        const isPasswordValid = await comparePassword(data.password, user.password);
        if (!isPasswordValid) {
            throw new Error('Invalid credentials');
        }

        if (!user.isActive) {
            throw new Error('Account is deactivated');
        }

        const tokenPayload: ITokenPayload = {
            id: user._id.toString(),
            email: user.email,
            role: user.role,
        };

        const accessToken = tokenService.generateAccessToken(tokenPayload);
        const refreshToken = tokenService.generateRefreshToken(tokenPayload);

        await tokenService.saveRefreshToken(refreshToken, user._id.toString());

        logger.info(`User logged in: ${user.email}`);

        return {
            user: {
                id: user._id.toString(),
                email: user.email,
                username: user.username,
                role: user.role,
            },
            tokens: {
                accessToken,
                refreshToken,
            },
        };
    }

    async refreshTokens(refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> {
        const isValid = await tokenService.validateRefreshToken(refreshToken);
        if (!isValid) {
            throw new Error('Invalid refresh token');
        }

        const payload = tokenService.verifyRefreshToken(refreshToken);
        const user = await User.findById(payload.id);

        if (!user || !user.isActive) {
            throw new Error('User not found or inactive');
        }

        await tokenService.revokeRefreshToken(refreshToken);

        const newTokenPayload: ITokenPayload = {
            id: user._id.toString(),
            email: user.email,
            role: user.role,
        };

        const newAccessToken = tokenService.generateAccessToken(newTokenPayload);
        const newRefreshToken = tokenService.generateRefreshToken(newTokenPayload);

        await tokenService.saveRefreshToken(newRefreshToken, user._id.toString());

        return {
            accessToken: newAccessToken,
            refreshToken: newRefreshToken,
        };
    }

    async logout(refreshToken: string): Promise<void> {
        await tokenService.revokeRefreshToken(refreshToken);
        logger.info('User logged out');
    }
}

export const authService = new AuthService();