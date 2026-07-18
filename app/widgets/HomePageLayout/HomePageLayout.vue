<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Empty from '~/components/Empty.vue';
import Pagination from '~/components/Pagination.vue';
import CardGrid from '~/shared/ui/CardGrid.vue';
import type { MovieSearchResult } from '~/shared/types';

const defaultSearchValue = 'Batman';
const route = useRoute();
const router = useRouter();

const search = computed(() => {
    const value = typeof route.query.s === 'string' ? route.query.s.trim() : '';
    return value || defaultSearchValue;
});

const currentPage = computed(() => {
    const page = Number(route.query.page ?? 1);
    return Number.isInteger(page) && page > 0 ? page : 1;
});

const requestQuery = computed(() => ({
    s: search.value,
    page: currentPage.value,
}));

const { data, pending, error } = await useFetch<MovieSearchResult>('/api/movies', {
    query: requestQuery,
});

const movies = computed(() => data.value?.items ?? []);
const totalPages = computed(() => data.value?.totalPages ?? 0);
const errorMessage = computed(() => {
    const payload = error.value?.data;
    return payload && typeof payload === 'object' && 'message' in payload
        ? String(payload.message)
        : 'Не удалось загрузить фильмы.';
});

const handlePageChange = async (page: number) => {
    if (page === currentPage.value || page < 1 || page > totalPages.value) return;

    await router.push({
        query: {
            ...route.query,
            s: search.value,
            page,
        },
    });
};
</script>

<template>
    <p v-if="error" class="request-error" role="alert">{{ errorMessage }}</p>
    <template v-else>
        <CardGrid :movies="movies" :is-loading="pending" />
        <Empty v-if="!pending && movies.length === 0" />
        <Pagination
            v-if="!pending && totalPages > 1"
            :current-page="currentPage"
            :total-pages="totalPages"
            @change="handlePageChange"
        />
    </template>
</template>

<style scoped>
.request-error {
    padding: var(--space-2xl) var(--space-md);
    text-align: center;
    color: var(--color-text-error);
}
</style>
