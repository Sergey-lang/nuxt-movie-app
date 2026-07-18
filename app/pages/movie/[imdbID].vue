<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import fallbackImage from '~/assets/no-image.png';
import MovieDetailsSkeleton from '~/components/Skeletons/MovieSkeleton/MovieDetailsSkeleton.vue';
import type { MovieDetails } from '~/shared/types';

const route = useRoute();
const router = useRouter();
const imdbID = computed(() => String(route.params.imdbID ?? ''));

const { data: movie, pending, error } = await useFetch<MovieDetails>(
    () => `/api/movies/${encodeURIComponent(imdbID.value)}`,
);

const poster = ref(fallbackImage);

watchEffect(() => {
    poster.value = movie.value?.Poster && movie.value.Poster !== 'N/A' ? movie.value.Poster : fallbackImage;
});

useSeoMeta({
    title: () => movie.value?.Title ?? 'Movie',
    description: () => movie.value?.Plot ?? 'Movie details',
    ogDescription: () => movie.value?.Plot ?? 'Movie details',
});

const handleImgError = () => {
    poster.value = fallbackImage;
};
</script>

<template>
    <MovieDetailsSkeleton v-if="pending" />
    <section v-else-if="error" class="movie-state" role="alert">
        <h1>Movie not found</h1>
        <Button @click="router.back()">Back</Button>
    </section>
    <section v-else-if="movie" class="movie-details">
        <div class="poster-box">
            <div class="poster-wrapper">
                <img
                    :src="poster"
                    :alt="`${movie.Title} poster`"
                    class="movie-poster"
                    @error="handleImgError"
                />
            </div>
        </div>
        <div class="movie-content">
            <h1 class="movie-title">{{ movie.Title }}</h1>
            <ul class="movie-meta">
                <li><strong>Year:</strong> {{ movie.Year }}</li>
                <li><strong>IMDb ID:</strong> {{ movie.imdbID }}</li>
                <li><strong>Type:</strong> {{ movie.Type }}</li>
                <li v-if="movie.Genre"><strong>Genre:</strong> {{ movie.Genre }}</li>
                <li v-if="movie.imdbRating"><strong>Rating:</strong> {{ movie.imdbRating }}</li>
            </ul>
            <p class="movie-description">{{ movie.Plot }}</p>
            <Button class="back-button" @click="router.back()">← Back</Button>
        </div>
    </section>
</template>

<style scoped>
.movie-details {
    display: flex;
    flex-direction: column;
    gap: var(--space-lg);
    max-width: var(--layout-details-max);
    margin: 0 auto;
    padding: var(--space-xl);
}

.movie-state {
    display: grid;
    place-items: center;
    gap: var(--space-md);
    padding: var(--space-3xl) var(--space-md);
}

.poster-box {
    display: flex;
    justify-content: center;
}

.poster-wrapper {
    width: 50%;
    aspect-ratio: 165 / 244;
    overflow: hidden;
    border-radius: var(--radius-lg);
    outline: var(--border-width) solid var(--color-brand);
    outline-offset: calc(-1 * var(--border-width));
}

.movie-poster {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.movie-content {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
}

.movie-title {
    font-size: var(--font-size-2xl);
    font-weight: var(--font-weight-bold);
}

.movie-meta {
    list-style: none;
}

.movie-description {
    line-height: var(--line-height-relaxed);
    color: var(--color-text-secondary);
}

.back-button {
    align-self: start;
}
</style>
