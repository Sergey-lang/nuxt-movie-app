<script setup lang="ts">
import Button from '~/components/Button.vue';

defineProps<{ totalResults?: number; query: string }>();
</script>

<template>
    <div class="search-bar">
        <div class="search-result">You searched for: {{ query }}</div>
        <Button
            variant="primary"
            icon
            >{{ totalResults }} results</Button
        >
    </div>
</template>

<style scoped>
.search-bar {
    gap: var(--space-search-gap);
    height: var(--size-search-bar-height);
    display: flex;
    align-items: center;
    justify-content: flex-start;
}

.search-result {
    font-size: var(--font-size-lg);
}

@media (max-width: 768px) {
    .search-bar {
        justify-content: center;
    }
}
</style>
