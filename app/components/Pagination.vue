<script setup lang="ts">
import { computed } from 'vue';
import {
    getPaginationItems,
    isPaginationItemDisabled,
    type PageItem,
} from '~/shared/utils/pagination';

defineOptions({ name: 'AppPagination' });

const props = defineProps<{
    currentPage: number;
    totalPages: number;
}>();

const emit = defineEmits<{
    change: [page: number];
}>();

const pagesToShow = computed<PageItem[]>(() =>
    getPaginationItems(props.currentPage, props.totalPages),
);

const isDisabled = (item: PageItem): boolean =>
    isPaginationItemDisabled(item, props.currentPage, props.totalPages);

const handleClick = (item: PageItem) => {
    if (isDisabled(item)) return;
    const page = item === 'prev' ? props.currentPage - 1 : item === 'next' ? props.currentPage + 1 : item;
    if (typeof page === 'number' && page !== props.currentPage) emit('change', page);
};
</script>

<template>
    <nav class="pagination" aria-label="Movie results pages">
        <button
            v-for="item in pagesToShow"
            :key="item"
            type="button"
            :disabled="isDisabled(item)"
            :aria-label="
                item === 'prev' ? 'Previous page' : item === 'next' ? 'Next page' : `Page ${item}`
            "
            :aria-current="item === currentPage ? 'page' : undefined"
            :class="[
                'pagination-button',
                {
                    active: item === currentPage,
                    dots: typeof item === 'string' && item.startsWith('dots'),
                },
            ]"
            @click="handleClick(item)"
        >
            <Icon v-if="item === 'prev'" name="icons:arrow" class="arrow arrow-left" />
            <Icon v-else-if="item === 'next'" name="icons:arrow" class="arrow arrow-right" />
            <span v-else-if="typeof item === 'string'">…</span>
            <span v-else>{{ item }}</span>
        </button>
    </nav>
</template>

<style scoped>
.pagination {
    width: min-content;
    margin: 0 auto;
    display: flex;
    border: var(--border-width) solid var(--color-border);
    border-radius: var(--radius-sm);
}

.pagination-button {
    display: grid;
    place-items: center;
    width: var(--size-pagination-width);
    height: var(--size-pagination-height);
    cursor: pointer;
    color: var(--color-text-primary);
}

.pagination-button:not(:last-child) {
    border-right: var(--border-width) solid var(--color-border);
}

.pagination-button.active {
    background-color: var(--color-surface-subtle);
}

.pagination-button:disabled {
    cursor: default;
    color: var(--color-text-disabled);
}

.pagination-button:focus-visible {
    outline: var(--focus-ring-width) solid var(--color-brand-hover);
    outline-offset: var(--focus-ring-offset);
}

.arrow {
    color: var(--color-brand);
}

.arrow-right {
    transform: rotate(180deg);
}
</style>
