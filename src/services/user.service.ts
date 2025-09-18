import { User, IUserDocument } from '../models/user.model';
import { IUserResponse } from '../types/user.types';
import { logger } from '../utils/logger';

export class UserService {
    async getAllUsers(): Promise<IUserResponse[]> {
        const users = await User.find({ isActive: true }).select('-password');
        return users.map(this.mapUserToResponse);
    }

    async getUserById(id: string): Promise<IUserResponse | null> {
        const user = await User.findById(id).select('-password');
        if (!user) return null;
        return this.mapUserToResponse(user);
    }

    async updateUser(id: string, data: Partial<IUserDocument>): Promise<IUserResponse | null> {
        const user = await User.findByIdAndUpdate(
            id,
            { $set: data },
            { new: true, runValidators: true }
        ).select('-password');

        if (!user) return null;

        logger.info(`User updated: ${user.email}`);
        return this.mapUserToResponse(user);
    }

    async deleteUser(id: string): Promise<void> {
        const user = await User.findByIdAndUpdate(
            id,
            { isActive: false },
            { new: true }
        );

        if (user) {
            logger.info(`User deactivated: ${user.email}`);
        }
    }

    private mapUserToResponse(user: IUserDocument): IUserResponse {
        return {
            id: user._id.toString(),
            email: user.email,
            name: user.name,
            role: user.role,
            isActive: user.isActive,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };
    }
}

export const userService = new UserService();