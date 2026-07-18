import { clearAuthTokens } from '~~/server/utils/auth';

export default defineEventHandler((event) => {
    clearAuthTokens(event);
    return { success: true };
});
