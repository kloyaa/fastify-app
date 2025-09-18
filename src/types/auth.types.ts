export interface ILoginRequest {
    email: string;
    password: string;
}

export interface IRegisterRequest {
    email: string;
    password: string;
    name: string;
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
        name: string;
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