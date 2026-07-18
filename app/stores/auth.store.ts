import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import type { LoginCredentials, Nullable, ProfileType } from '~/shared/types';

type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'anonymous';

const getErrorMessage = (error: unknown): string => {
    if (error && typeof error === 'object' && 'data' in error) {
        const data = error.data;

        if (data && typeof data === 'object' && 'message' in data && typeof data.message === 'string') {
            return data.message;
        }
    }

    return 'Не удалось выполнить запрос. Попробуйте ещё раз.';
};

export const useAuthStore = defineStore('auth', () => {
    const requestFetch = useRequestFetch();
    const user = ref<ProfileType | null>(null);
    const status = ref<AuthStatus>('idle');
    const error = ref<Nullable<string>>(null);
    let sessionRequest: Promise<ProfileType | null> | null = null;

    const isAuthenticated = computed(() => status.value === 'authenticated' && user.value !== null);
    const isLoading = computed(() => status.value === 'loading');

    const fetchSession = async (force = false): Promise<ProfileType | null> => {
        if (!force && status.value === 'authenticated') return user.value;
        if (!force && status.value === 'anonymous') return null;
        if (sessionRequest) return sessionRequest;

        status.value = 'loading';
        error.value = null;

        sessionRequest = requestFetch<ProfileType>('/api/auth/profile')
            .then((profile) => {
                user.value = profile;
                status.value = 'authenticated';
                return profile;
            })
            .catch(() => {
                user.value = null;
                status.value = 'anonymous';
                return null;
            })
            .finally(() => {
                sessionRequest = null;
            });

        return sessionRequest;
    };

    const login = async (credentials: LoginCredentials): Promise<boolean> => {
        status.value = 'loading';
        error.value = null;

        try {
            user.value = await requestFetch<ProfileType>('/api/auth/login', {
                method: 'POST',
                body: credentials,
            });
            status.value = 'authenticated';
            return true;
        } catch (loginError: unknown) {
            user.value = null;
            status.value = 'anonymous';
            error.value = getErrorMessage(loginError);
            return false;
        }
    };

    const logout = async (): Promise<void> => {
        try {
            await requestFetch('/api/auth/logout', { method: 'POST' });
        } finally {
            user.value = null;
            status.value = 'anonymous';
            error.value = null;
        }
    };

    return {
        user,
        status,
        error,
        isAuthenticated,
        isLoading,
        fetchSession,
        login,
        logout,
    };
});
