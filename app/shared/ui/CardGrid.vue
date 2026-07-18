<script setup lang="ts">
import MovieSkeleton from '~/components/Skeletons/MovieSkeleton/MovieSkeleton.vue';
import type { MovieSummary } from '~/shared/types';

defineProps<{
    movies: MovieSummary[];
    isLoading: boolean;
}>();
</script>

<template>
    <div class="movie-grid">
        <template v-if="isLoading">
            <MovieSkeleton v-for="index in 8" :key="index" />
        </template>
        <template v-else>
            <MovieCard v-for="movie in movies" :key="movie.imdbID" v-bind="movie" />
        </template>
    </div>
</template>

<style scoped>
.movie-grid {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    margin: 0 auto;
    padding: var(--layout-grid-top) 0 var(--layout-grid-bottom);
    width: 100%;
    align-items: start;
}

.movie-grid :deep(.movie-card) {
    grid-column: span 3;
    width: 100%;
}

@media (max-width: 1024px) {
    .movie-grid :deep(.movie-card) {
        grid-column: span 6;
    }
}

@media (min-width: 768px) {
    .movie-grid {
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        gap: var(--layout-grid-column-gap);
    }
}
</style>
