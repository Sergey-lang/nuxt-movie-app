import type { LoginCredentials, ProfileType } from '~/shared/types';
import {
    getAuthBaseUrl,
    saveAuthTokens,
    toPublicApiError,
    toPublicProfile,
} from '~~/server/utils/auth';

type AuthTokens = {
    access_token: string;
    refresh_token: string;
};

export default defineEventHandler(async (event): Promise<ProfileType> => {
    const credentials = await readBody<Partial<LoginCredentials>>(event);

    if (!credentials.email || !credentials.password) {
        throw createError({ statusCode: 400, message: 'Введите email и пароль.' });
    }

    try {
        const tokens = await $fetch<AuthTokens>(`${getAuthBaseUrl()}/auth/login`, {
            method: 'POST',
            body: credentials,
        });
        saveAuthTokens(event, tokens);

        const profile = await $fetch<ProfileType & Record<string, unknown>>(
            `${getAuthBaseUrl()}/auth/profile`, {
            headers: { Authorization: `Bearer ${tokens.access_token}` },
            },
        );
        return toPublicProfile(profile);
    } catch (error: unknown) {
        return toPublicApiError(error, 'Сервис авторизации временно недоступен.');
    }
});
