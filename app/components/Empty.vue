<script setup lang="ts">
defineOptions({ name: 'EmptyState' });
</script>

<template>
    <div class="no-result">
        <p class="no-result__text">Nothing found for your search.</p>
    </div>
</template>

<style scoped>
.no-result {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: var(--space-2xl) var(--space-md);
    text-align: center;
    color: var(--color-text-primary);
    height: 100%;
}

.no-result__text {
    font-size: var(--font-size-md);
}
</style>
