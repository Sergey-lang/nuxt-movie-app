<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useDebounceFn } from '@vueuse/core';
import { useRoute, useRouter } from 'vue-router';

const defaultSearchValue = 'Batman';
const route = useRoute();
const router = useRouter();
const inputSearch = ref(
    typeof route.query.s === 'string' && route.query.s.trim() ? route.query.s : defaultSearchValue,
);

const isHomePage = computed(() => route.path === '/');

const applySearch = async () => {
    const search = inputSearch.value.trim() || defaultSearchValue;
    inputSearch.value = search;

    if (route.query.s === search && !route.query.page) return;

    await router.replace({
        query: {
            ...route.query,
            s: search,
            page: undefined,
        },
    });
};

const applySearchDebounced = useDebounceFn(applySearch, 500);

watch(inputSearch, () => {
    if (isHomePage.value) applySearchDebounced();
});

watch(
    () => route.query.s,
    (value) => {
        const search = typeof value === 'string' && value.trim() ? value : defaultSearchValue;
        if (search !== inputSearch.value) inputSearch.value = search;
    },
);
</script>

<template>
    <Header>
        <div v-if="isHomePage" class="search-bar">
            <Input
                v-model="inputSearch"
                icon
                autocomplete="off"
                aria-label="Search for a movie"
                type="search"
                name="search"
                @keyup.enter="applySearch"
            />
        </div>
    </Header>
</template>
