<script setup lang="ts">
defineOptions({ name: 'PageContainer' });
</script>

<template>
    <div class="base-container">
        <slot />
    </div>
</template>

<style scoped>
.base-container {
    max-width: var(--layout-container-max);
    margin: 0 auto;
    padding-bottom: var(--layout-container-bottom);
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

@media (max-width: 1280px) {
    .base-container {
        padding-right: var(--layout-container-gutter);
        padding-left: var(--layout-container-gutter);
    }
}
</style>
