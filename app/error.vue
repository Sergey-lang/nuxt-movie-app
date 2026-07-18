<script setup lang="ts">
import type { NuxtError } from '#app';

const { error = undefined } = defineProps<{
    error?: NuxtError;
}>();

</script>

<template>
    <section class="not-found">
        <h1 class="title">{{ error?.statusCode }}</h1>
        <p class="subtitle">Страница не найдена</p>
        <NuxtLink to="/" class="back-link">← На главную</NuxtLink>
    </section>
</template>

<style scoped>
.not-found {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    height: 100vh;
    padding: var(--space-xl);
    color: var(--color-grey-800);
}

.title {
    font-size: var(--font-size-display);
    font-weight: var(--font-weight-bold);
    margin-bottom: var(--space-md);
}

.subtitle {
    font-size: var(--font-size-xl);
    margin-bottom: var(--space-xl);
}

.back-link {
    font-size: var(--font-size-md);
    color: var(--color-text-on-brand);
    background-color: var(--color-brand);
    padding: var(--space-link-block) var(--space-lg);
    border-radius: var(--radius-md);
    text-decoration: none;
    transition: background-color var(--duration-fast) var(--easing-standard);
}

.back-link:hover {
    background-color: var(--color-brand-link-hover);
}
</style>
