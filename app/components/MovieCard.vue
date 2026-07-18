<script setup lang="ts">
import { ref } from 'vue';
import fallbackImage from '~/assets/no-image.png';
import type { MovieSummary } from '~/shared/types';

const props = defineProps<MovieSummary>();
const imgSrc = ref(props.Poster && props.Poster !== 'N/A' ? props.Poster : fallbackImage);

const handleImgError = () => {
    if (imgSrc.value !== fallbackImage) imgSrc.value = fallbackImage;
};
</script>

<template>
    <NuxtLink :to="`/movie/${imdbID}`" class="movie-card">
        <article>
            <div class="poster-wrapper">
                <img
                    :src="imgSrc"
                    :alt="`${Title} poster`"
                    class="movie-poster"
                    loading="lazy"
                    @error="handleImgError"
                />
            </div>
            <div class="movie-info">
                <p class="movie-info-text">Name: {{ Title }}</p>
                <p class="movie-info-text">Year: {{ Year }}</p>
                <p class="movie-info-text">IMDb ID: {{ imdbID }}</p>
                <p class="movie-info-text">Type: {{ Type }}</p>
            </div>
        </article>
    </NuxtLink>
</template>

<style scoped>
.movie-card {
    display: block;
    overflow: hidden;
    background: var(--color-surface);
    transition: transform var(--duration-normal) var(--easing-standard);
}

.movie-card article {
    display: flex;
    gap: var(--space-card-gap);
    flex-direction: column;
}

.movie-card:focus-visible {
    outline: var(--focus-ring-width) solid var(--color-brand-hover);
    outline-offset: var(--focus-ring-offset);
    border-radius: var(--radius-lg);
}

.poster-wrapper {
    width: 100%;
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

.movie-info {
    display: flex;
    padding: 0 var(--space-card-inline);
    flex-direction: column;
    align-items: start;
}

.movie-info-text {
    font-size: var(--font-size-md);
    color: var(--color-text-card);
}
</style>
