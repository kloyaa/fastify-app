import { FastifyInstance } from 'fastify';
import { authController } from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth.middleware';

const registerSchema = {
    description: 'Register a new user',
    tags: ['Auth'],
    body: {
        type: 'object',
        required: ['email', 'password', 'name'],
        properties: {
            email: { type: 'string', format: 'email' },
            password: { type: 'string', minLength: 6 },
            name: { type: 'string', minLength: 2 }
        }
    },
    response: {
        201: {
            description: 'Successful registration',
            type: 'object',
            properties: {
                user: {
                    type: 'object',
                    properties: {
                        id: { type: 'string' },
                        email: { type: 'string' },
                        name: { type: 'string' },
                        role: { type: 'string' }
                    }
                },
                tokens: {
                    type: 'object',
                    properties: {
                        accessToken: { type: 'string' },
                        refreshToken: { type: 'string' }
                    }
                }
            }
        }
    }
};

const loginSchema = {
    description: 'Login user',
    tags: ['Auth'],
    body: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
            email: { type: 'string', format: 'email' },
            password: { type: 'string', minLength: 6 }
        }
    },
    response: {
        200: {
            description: 'Successful login',
            type: 'object',
            properties: {
                user: {
                    type: 'object',
                    properties: {
                        id: { type: 'string' },
                        email: { type: 'string' },
                        name: { type: 'string' },
                        role: { type: 'string' }
                    }
                },
                tokens: {
                    type: 'object',
                    properties: {
                        accessToken: { type: 'string' },
                        refreshToken: { type: 'string' }
                    }
                }
            }
        }
    }
};

const refreshSchema = {
    description: 'Refresh access token',
    tags: ['Auth'],
    body: {
        type: 'object',
        required: ['refreshToken'],
        properties: {
            refreshToken: { type: 'string' }
        }
    },
    response: {
        200: {
            description: 'New tokens',
            type: 'object',
            properties: {
                tokens: {
                    type: 'object',
                    properties: {
                        accessToken: { type: 'string' },
                        refreshToken: { type: 'string' }
                    }
                }
            }
        }
    }
};

const meSchema = {
    description: 'Get current user',
    tags: ['Auth'],
    security: [{ bearerAuth: [] }],
    response: {
        200: {
            description: 'Current user info',
            type: 'object',
            properties: {
                user: {
                    type: 'object',
                    properties: {
                        id: { type: 'string' },
                        email: { type: 'string' },
                        role: { type: 'string' }
                    }
                }
            }
        }
    }
};

export const authRoutes = async (
    fastify: FastifyInstance
): Promise<void> => {
    fastify.post('/register', { schema: registerSchema }, authController.register);
    fastify.post('/login', { schema: loginSchema }, authController.login);
    fastify.post('/refresh', { schema: refreshSchema }, authController.refreshToken);
    fastify.post('/logout', authController.logout);
    fastify.get('/me', {
        preHandler: authenticate,
        schema: meSchema
    }, authController.me);
};