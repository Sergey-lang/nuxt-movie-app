import type { ProfileType } from '~/shared/types';
import {
    ACCESS_TOKEN_COOKIE,
    clearAuthTokens,
    getAuthBaseUrl,
    toPublicApiError,
    toPublicProfile,
} from '~~/server/utils/auth';

export default defineEventHandler(async (event): Promise<ProfileType> => {
    const accessToken = getCookie(event, ACCESS_TOKEN_COOKIE);

    if (!accessToken) {
        throw createError({ statusCode: 401, message: 'Требуется авторизация.' });
    }

    try {
        const profile = await $fetch<ProfileType & Record<string, unknown>>(
            `${getAuthBaseUrl()}/auth/profile`, {
            headers: { Authorization: `Bearer ${accessToken}` },
            },
        );
        return toPublicProfile(profile);
    } catch (error: unknown) {
        clearAuthTokens(event);
        return toPublicApiError(error, 'Не удалось загрузить профиль.');
    }
});
