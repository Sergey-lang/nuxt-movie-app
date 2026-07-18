<script setup lang="ts">
import type { Nullable } from '~/shared/types';

defineOptions({ name: 'BaseInput', inheritAttrs: false });

type OwnProps = {
    icon?: boolean;
    error?: Nullable<string>;
};

withDefaults(defineProps<OwnProps>(), {
    icon: false,
    error: null,
});

const model = defineModel<string>({ default: '' });
</script>

<template>
    <div class="input-wrapper">
        <input
            :value="model"
            class="input"
            v-bind="$attrs"
            :aria-invalid="Boolean(error)"
            @input="model = ($event.target as HTMLInputElement).value"
        />
        <Icon
            v-if="icon"
            name="icons:search"
            class="search-icon"
        />
        <span
            v-if="error"
            class="error"
            >{{ error }}</span
        >
    </div>
</template>

<style scoped>
.input-wrapper {
    position: relative;
}

.input {
    width: var(--size-input-width);
    border: var(--border-width) solid var(--color-border);
    border-radius: var(--radius-sm);
    font-size: var(--font-size-sm);
    color: var(--color-text-disabled);
    padding: var(--space-sm) calc(var(--space-field-inline) + var(--size-icon-sm) + var(--focus-ring-width)) var(--space-sm) var(--space-field-inline);
}

.error {
    position: absolute;
    font-size: var(--font-size-xs);
    bottom: var(--offset-field-error);
    right: 0;
    color: var(--color-text-error);
}

.input:focus-visible {
    outline: var(--focus-ring-width) solid var(--color-brand-hover);
    outline-offset: var(--focus-ring-offset);
    z-index: 1;
}

.search-icon {
    position: absolute;
    right: var(--space-field-inline);
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
}
</style>
