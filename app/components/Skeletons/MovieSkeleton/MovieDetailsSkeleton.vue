<template>
    <section class="movie-details">
        <div class="poster-box">
            <div class="poster-wrapper">
                <div class="poster-skeleton" />
            </div>
        </div>
        <div class="movie-content">
            <div class="skeleton-title" />
            <ul class="movie-meta">
                <li class="skeleton-line w-40" />
                <li class="skeleton-line w-50" />
                <li class="skeleton-line w-30" />
            </ul>
            <div class="skeleton-paragraph">
                <div class="skeleton-line w-100" />
                <div class="skeleton-line w-90" />
                <div class="skeleton-line w-95" />
            </div>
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

.poster-box {
    display: flex;
    justify-content: center;
    width: 100%;
}

.poster-wrapper {
    width: 50%;
    aspect-ratio: 165 / 244;
    overflow: hidden;
    border-radius: var(--radius-lg);
    outline: var(--border-width) solid var(--color-brand);
    outline-offset: calc(-1 * var(--border-width));
    display: flex;
    align-items: center;
    justify-content: center;
}

.poster-skeleton {
    width: 100%;
    height: 100%;
    background-color: var(--color-surface-skeleton);
    animation: pulse var(--duration-skeleton) var(--easing-pulse) infinite;
    border-radius: var(--radius-lg);
}

.skeleton-title {
    width: 60%;
    height: var(--size-skeleton-title);
    background-color: var(--color-surface-skeleton);
    animation: pulse var(--duration-skeleton) var(--easing-pulse) infinite;
    border-radius: var(--radius-skeleton-title);
}

.skeleton-line {
    height: var(--size-icon-sm);
    background-color: var(--color-surface-skeleton);
    animation: pulse var(--duration-skeleton) var(--easing-pulse) infinite;
    border-radius: var(--radius-xs);
    margin-bottom: var(--space-xs);
}

.skeleton-paragraph .skeleton-line {
    margin-bottom: var(--space-skeleton-paragraph);
}

.w-100 {
    width: 100%;
}

.w-95 {
    width: 95%;
}

.w-90 {
    width: 90%;
}

.w-50 {
    width: 50%;
}

.w-40 {
    width: 40%;
}

.w-30 {
    width: 30%;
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
