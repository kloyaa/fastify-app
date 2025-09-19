export interface ILoginRequest {
    email: string;
    password: string;
}

export interface IRegisterRequest {
    email: string;
    password: string;
    username: string;
}

export interface ITokenPayload {
    id: string;
    email: string;
    role: string;
}

export interface IAuthResponse {
    user: {
        id: string;
        email: string;
        username: string;
        role: string;
    };
    tokens: {
        accessToken: string;
        refreshToken: string;
    };
}

export interface IRefreshTokenRequest {
    refreshToken: string;
}