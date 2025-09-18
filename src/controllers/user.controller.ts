import { FastifyReply, FastifyRequest } from 'fastify';
import { userService } from '../services/user.service';
import { updateUserSchema } from '../utils/validators';

export class UserController {
    async getAllUsers(
        request: FastifyRequest,
        reply: FastifyReply
    ): Promise<void> {
        try {
            const users = await userService.getAllUsers();
            return reply.code(200).send({ users });
        } catch (error: any) {
            return reply.code(500).send({ error: error.message });
        }
    }

    async getUserById(
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ): Promise<void> {
        try {
            const user = await userService.getUserById(request.params.id);

            if (!user) {
                return reply.code(404).send({ error: 'User not found' });
            }

            return reply.code(200).send({ user });
        } catch (error: any) {
            return reply.code(500).send({ error: error.message });
        }
    }

    async updateUser(
        request: FastifyRequest<{ Params: { id: string }; Body: any }>,
        reply: FastifyReply
    ): Promise<void> {
        try {
            const { error } = updateUserSchema.validate(request.body);
            if (error) {
                return reply.code(400).send({ error: error.details[0]?.message });
            }

            const user = await userService.updateUser(request.params.id, request.body);

            if (!user) {
                return reply.code(404).send({ error: 'User not found' });
            }

            return reply.code(200).send({ user });
        } catch (error: any) {
            return reply.code(500).send({ error: error.message });
        }
    }

    async deleteUser(
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
    ): Promise<void> {
        try {
            await userService.deleteUser(request.params.id);
            return reply.code(204).send();
        } catch (error: any) {
            return reply.code(500).send({ error: error.message });
        }
    }
}

export const userController = new UserController();