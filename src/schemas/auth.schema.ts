import { FastifySchema } from "fastify";

// 🔹 Reusable objects
const userSchema = {
    type: 'object',
    properties: {
        id: { type: 'string' },
        email: { type: 'string', format: 'email' },
        name: { type: 'string' },
        role: { type: 'string' },
    },
};

const tokensSchema = {
    type: 'object',
    properties: {
        accessToken: { type: 'string' },
        refreshToken: { type: 'string' },
    },
};

// 🔹 Auth schemas
export const registerSchema: FastifySchema = {
    description: 'Register a new user',
    tags: ['Auth'],
    body: {
        type: 'object',
        properties: {
            email: { type: 'string', format: 'email' },
            password: { type: 'string', minLength: 6 },
            name: { type: 'string', minLength: 2 },
        },
    },
    response: {
        201: {
            description: 'Successful registration',
            type: 'object',
            properties: {
                user: userSchema,
                tokens: tokensSchema,
            },
        },
    },
};

export const loginSchema: FastifySchema = {
    description: 'Login user',
    tags: ['Auth'],
    body: {
        type: 'object',
        properties: {
            email: { type: 'string', format: 'email' },
            password: { type: 'string', minLength: 6 },
        },
    },
    response: {
        200: {
            description: 'Successful login',
            type: 'object',
            properties: {
                user: userSchema,
                tokens: tokensSchema,
            },
        },
    },
};

export const refreshSchema: FastifySchema = {
    description: 'Refresh access token',
    tags: ['Auth'],
    body: {
        type: 'object',
        properties: {
            refreshToken: { type: 'string' },
        },
    },
    response: {
        200: {
            description: 'New tokens',
            type: 'object',
            properties: {
                tokens: tokensSchema,
            },
        },
    },
};

export const meSchema: FastifySchema = {
    description: 'Get current user',
    tags: ['Auth'],
    security: [{ bearerAuth: [] }],
    response: {
        200: {
            description: 'Current user info',
            type: 'object',
            properties: {
                user: userSchema,
            },
        },
    },
};