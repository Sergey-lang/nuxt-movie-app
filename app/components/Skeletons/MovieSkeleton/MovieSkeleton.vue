<template>
    <article class="movie-card skeleton">
        <div class="poster-wrapper">
            <div class="poster-skeleton" />
        </div>
        <div class="movie-info">
            <div class="line w-80" />
            <div class="line w-60" />
            <div class="line w-70" />
            <div class="line w-40" />
        </div>
    </article>
</template>

<style scoped>
.movie-card {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: var(--space-card-gap);
    background: var(--color-surface);
    border-radius: var(--radius-lg);
    overflow: hidden;
}

.poster-wrapper {
    width: 100%;
    aspect-ratio: 165 / 244;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: var(--radius-lg);
    outline: var(--border-width) solid var(--color-brand);
    outline-offset: calc(-1 * var(--border-width));
    overflow: hidden;
}

.poster-skeleton {
    width: 100%;
    height: 100%;
    background-color: var(--color-surface-skeleton);
    animation: pulse var(--duration-skeleton) var(--easing-pulse) infinite;
}

.movie-info {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
}

.line {
    height: var(--size-icon-sm);
    background-color: var(--color-surface-skeleton);
    border-radius: var(--radius-xs);
    animation: pulse var(--duration-skeleton) var(--easing-pulse) infinite;
}

.w-80 {
    width: 80%;
}

.w-60 {
    width: 60%;
}

.w-70 {
    width: 70%;
}

.w-40 {
    width: 40%;
}

@keyframes pulse {
    0%,
    100% {
        opacity: var(--opacity-skeleton-low);
    }
    50% {
        opacity: 1;
    }
}
</style>
