import mongoose, { Schema, Document } from 'mongoose';

export interface IRefreshToken {
    token: string;
    userId: Schema.Types.ObjectId;
    expiresAt: Date;
    createdAt: Date;
}

export interface IRefreshTokenDocument extends IRefreshToken, Document { }

const refreshTokenSchema = new Schema<IRefreshTokenDocument>(
    {
        token: {
            type: String,
            required: true,
            unique: true,
            index: true,
        },
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        expiresAt: {
            type: Date,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

// TTL index to automatically delete expired tokens
refreshTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const RefreshToken = mongoose.model<IRefreshTokenDocument>(
    'RefreshToken',
    refreshTokenSchema
);