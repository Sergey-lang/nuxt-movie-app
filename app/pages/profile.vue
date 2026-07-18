<script setup lang="ts">
import { useAuthStore } from '~/stores/auth.store';

useSeoMeta({
    title: 'Profile',
    description: 'Movie account profile',
});

definePageMeta({
    middleware: 'auth',
});

const authStore = useAuthStore();
</script>

<template>
    <section v-if="authStore.user" class="profile">
        <img
            :src="authStore.user.avatar"
            :alt="`${authStore.user.name} avatar`"
            class="avatar"
        />
        <h1 class="name">{{ authStore.user.name }}</h1>
        <p class="role">{{ authStore.user.role }}</p>
        <a :href="`mailto:${authStore.user.email}`">{{ authStore.user.email }}</a>
    </section>
</template>

<style scoped>
.profile {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: var(--space-xl) var(--space-md);
    text-align: center;
    max-width: var(--layout-profile-max);
    margin: 0 auto;
}

.avatar {
    width: var(--size-avatar);
    height: var(--size-avatar);
    object-fit: cover;
    border-radius: var(--radius-round);
    margin-bottom: var(--space-md);
}

.name {
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-semibold);
    margin: var(--space-xs) 0;
}

.role {
    margin-bottom: var(--space-md);
    color: var(--color-text-muted);
}
</style>
