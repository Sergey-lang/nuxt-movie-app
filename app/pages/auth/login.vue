<script setup lang="ts">
import { reactive } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { LoginCredentials } from '~/shared/types';
import { useAuthStore } from '~/stores/auth.store';

useSeoMeta({
    title: 'Login',
    description: 'Sign in to your Movie account',
});

definePageMeta({
    layout: 'auth',
});

const authStore = useAuthStore();
const route = useRoute();
const router = useRouter();
const form = reactive<LoginCredentials>({ email: '', password: '' });

const getRedirectPath = (): string => {
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/';
    return redirect.startsWith('/') && !redirect.startsWith('//') ? redirect : '/';
};

const submit = async () => {
    if (!form.email.trim() || !form.password) {
        authStore.error = 'Введите email и пароль.';
        return;
    }

    const isLoggedIn = await authStore.login({
        email: form.email.trim(),
        password: form.password,
    });

    if (isLoggedIn) {
        await router.replace(getRedirectPath());
    }
};
</script>

<template>
    <div class="login">
        <form class="login__form" @submit.prevent="submit">
            <h1>Login</h1>
            <Input
                v-model="form.email"
                placeholder="Email"
                type="email"
                autocomplete="email"
                :disabled="authStore.isLoading"
                required
            />
            <Input
                v-model="form.password"
                placeholder="Password"
                type="password"
                autocomplete="current-password"
                :disabled="authStore.isLoading"
                required
            />
            <p v-if="authStore.error" class="login__error" role="alert">
                {{ authStore.error }}
            </p>
            <Button
                type="submit"
                class="login__form_btn"
                :disabled="authStore.isLoading"
            >
                {{ authStore.isLoading ? 'Signing in…' : 'Login' }}
            </Button>
            <div class="login__demo-credentials">
                <p>Test credentials</p>
                <p><strong>Email:</strong> john@mail.com</p>
                <p><strong>Password:</strong> changeme</p>
            </div>
        </form>
    </div>
</template>

<style scoped>
.login {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
}

.login__form {
    width: min(100% - var(--space-xl), var(--layout-form-max));
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    align-items: center;
    padding: var(--space-xl);
    border-radius: var(--radius-2xl);
}

.login__form_btn,
.login__form :deep(.input-wrapper),
.login__form :deep(.input) {
    width: 100%;
}

.login__error {
    width: 100%;
    color: var(--color-text-error);
    font-size: var(--font-size-sm);
}

.login__demo-credentials {
    width: 100%;
    padding: var(--space-panel-block) var(--space-md);
    border-radius: var(--radius-xl);
    background-color: var(--color-surface-translucent);
    font-size: var(--font-size-sm);
    line-height: var(--line-height-normal);
}

.login__demo-credentials p:first-child {
    margin-bottom: var(--space-2xs);
    font-weight: var(--font-weight-semibold);
}
</style>
