<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import ConfirmPopup from '~/components/ConfirmPopup.vue';
import { useAuthStore } from '~/stores/auth.store';

defineOptions({ name: 'AppHeader' });

const authStore = useAuthStore();
const router = useRouter();
const isLogoutConfirmationOpened = ref(false);

const logout = async () => {
    await authStore.logout();
    isLogoutConfirmationOpened.value = false;
    await router.push('/auth/login');
};
</script>

<template>
    <header class="header">
        <NuxtLink to="/" class="logo">
            <img src="~/assets/logo.svg" alt="Movie app" class="logo" />
        </NuxtLink>
        <slot />
        <ul v-if="authStore.isAuthenticated" class="profile__bar">
            <li>
                <NuxtLink to="/profile" active-class="profile__link-active" title="View profile">
                    <span class="profile__link">
                        <Icon name="icons:profile" class="profile__icon" />
                        <span>{{ authStore.user?.name }}</span>
                    </span>
                </NuxtLink>
            </li>
            <li>
                <button
                    type="button"
                    aria-label="Logout"
                    title="Logout"
                    class="exit-button"
                    @click="isLogoutConfirmationOpened = true"
                >
                    <Icon name="icons:exit" class="exit-button__icon" />
                </button>
            </li>
        </ul>
        <NuxtLink v-else to="/auth/login">Login</NuxtLink>
        <ConfirmPopup
            :is-opened="isLogoutConfirmationOpened"
            text="Are you sure you want to log out?"
            @cancel="isLogoutConfirmationOpened = false"
            @ok="logout"
        />
    </header>
</template>

<style scoped>
.header {
    height: var(--size-header-height);
    padding: var(--space-2xl) 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.profile__bar,
.profile__link {
    display: flex;
    align-items: center;
    gap: var(--space-header-item);
}

.profile__link-active {
    font-weight: var(--font-weight-bold);
}

.profile__icon,
.exit-button__icon {
    width: var(--size-icon-sm);
}

.exit-button {
    display: flex;
    align-items: center;
    color: inherit;
    cursor: pointer;
}

@media (max-width: 768px) {
    .header {
        height: auto;
        flex-direction: column;
        padding: var(--space-md) 0;
        gap: var(--space-xs);
    }

    .profile__bar {
        display: none;
    }
}
</style>
