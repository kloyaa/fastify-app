import Joi from 'joi';

export const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
});

export const registerSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string()
        .min(6)
        .pattern(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,30}$/)
        .required()
        .messages({
            "string.empty": "Password is required",
            "string.min": "Password must be at least 6 characters long",
            "string.pattern.base":
                "Password must contain at least one letter, one number, and one special character (@, $, !, %, *, ?, &).",
        }),
    username: Joi.string()
        .min(3)
        .max(30)
        .pattern(/^(?![_.])(?!.*[_.]{2})[a-zA-Z0-9._]+(?<![_.])$/)
        .required()
        .messages({
            "string.empty": "Username is required",
            "string.min": "Username must be at least 3 characters long",
            "string.max": "Username must not exceed 30 characters",
            "string.pattern.base":
                "Username can only contain letters, numbers, dots, and underscores, " +
                "cannot start or end with dot/underscore, and cannot have consecutive dots/underscores",
        }),

});

export const refreshTokenSchema = Joi.object({
    refreshToken: Joi.string().required(),
});

export const updateUserSchema = Joi.object({
    name: Joi.string().min(2).max(100).optional(),
    email: Joi.string().email().optional(),
}).min(1);