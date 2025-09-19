import { Document } from "mongoose";

export enum UserRole {
    BASIC = 'basic',
    ADMIN = 'admin',
}

export interface IUser extends Document {
    _id: string;
    email: string;
    password: string;
    username: string;
    role: UserRole;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface IUserResponse {
    id: string;
    email: string;
    name: string;
    role: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

