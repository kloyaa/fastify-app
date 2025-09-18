import { FastifyInstance } from 'fastify';
import { buildApp } from '../../src/app';
import { connectDatabase, disconnectDatabase } from '../../src/config/database.config';
import { User } from '../../src/models/user.model';

describe('Auth Routes Integration', () => {
    let app: FastifyInstance;

    beforeAll(async () => {
        await connectDatabase();
        app = await buildApp();
    });

    afterAll(async () => {
        await User.deleteMany({});
        await disconnectDatabase();
        await app.close();
    });

    describe('POST /api/auth/register', () => {
        it('should register a new user', async () => {
            const response = await app.inject({
                method: 'POST',
                url: '/api/auth/register',
                payload: {
                    email: 'integration@test.com',
                    password: 'password123',
                    name: 'Integration Test',
                },
            });

            expect(response.statusCode).toBe(201);
            const body = JSON.parse(response.body);
            expect(body).toHaveProperty('user');
            expect(body).toHaveProperty('tokens');
            expect(body.user.email).toBe('integration@test.com');
        });
    });
});