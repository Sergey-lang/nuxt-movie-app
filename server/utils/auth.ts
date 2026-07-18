import type { H3Event } from 'h3';
import type { ProfileType } from '~/shared/types';

export const ACCESS_TOKEN_COOKIE = 'access_token';
export const REFRESH_TOKEN_COOKIE = 'refresh_token';

type AuthTokens = {
    access_token: string;
    refresh_token: string;
};

type ExternalProfile = ProfileType & Record<string, unknown>;

const cookieOptions = {
    httpOnly: true,
    path: '/',
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
};

export const getAuthBaseUrl = (): string => {
    const config = useRuntimeConfig();
    return config.authBaseUrl.replace(/\/$/, '');
};

export const saveAuthTokens = (event: H3Event, tokens: AuthTokens): void => {
    setCookie(event, ACCESS_TOKEN_COOKIE, tokens.access_token, {
        ...cookieOptions,
        maxAge: 60 * 60 * 24,
    });
    setCookie(event, REFRESH_TOKEN_COOKIE, tokens.refresh_token, {
        ...cookieOptions,
        maxAge: 60 * 60 * 24 * 7,
    });
};

export const clearAuthTokens = (event: H3Event): void => {
    deleteCookie(event, ACCESS_TOKEN_COOKIE, cookieOptions);
    deleteCookie(event, REFRESH_TOKEN_COOKIE, cookieOptions);
};

export const toPublicProfile = (profile: ExternalProfile): ProfileType => ({
    id: profile.id,
    email: profile.email,
    name: profile.name,
    role: profile.role,
    avatar: profile.avatar,
});

export const toPublicApiError = (error: unknown, fallbackMessage: string): never => {
    const statusCode =
        error && typeof error === 'object' && 'statusCode' in error && typeof error.statusCode === 'number'
            ? error.statusCode
            : 502;

    throw createError({
        statusCode: statusCode === 401 ? 401 : 502,
        message: statusCode === 401 ? 'Неверный email или пароль.' : fallbackMessage,
    });
};
