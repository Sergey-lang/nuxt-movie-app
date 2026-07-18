<script setup lang="ts">
defineOptions({ name: 'BaseButton' });

type Variant = 'primary' | 'secondary' | 'third' | 'line';
type Size = 's' | 'l';

const {
    variant = 'primary',
    size = 's',
    type = 'button',
    icon = false,
} = defineProps<{
    variant?: Variant;
    size?: Size;
    icon?: boolean;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    autofocus?: boolean;
}>();
</script>

<template>
    <button
        class="button"
        :class="[`variant--${variant}`, `size--${size}`]"
        v-bind="$attrs"
        :type="type"
        :disabled="disabled"
        :autofocus="autofocus"
    >
        <Icon
            v-if="icon && variant !== 'primary'"
            name="icons:plus"
            :class="['icon', { 'icon--disabled': disabled }]"
        />
        <span class="btn-name">
            <slot />
        </span>
    </button>
</template>

<style scoped>
.button {
    padding: var(--space-button-block) var(--space-button-inline);
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius-sm);
    color: var(--color-text-on-brand);
    font-size: var(--font-size-sm);
    gap: var(--radius-sm);
    cursor: pointer;
}

.button:focus-visible {
    outline: var(--focus-ring-width) solid var(--color-brand-hover);
    outline-offset: var(--focus-ring-offset);
    z-index: 1;
}

.variant--primary {
    background: var(--color-brand);
}

.variant--primary:hover {
    background: var(--color-brand-hover);
}

.variant--secondary {
    background: transparent;
    border: var(--border-width) solid var(--color-border);
    color: var(--color-brand-hover);
}

.variant--secondary:hover {
    border-color: var(--color-brand-hover);
}

.variant--third {
    background: transparent;
    border: none;
    color: var(--color-brand-hover);
}

.variant--third:hover {
    background: var(--color-brand-soft);
    color: var(--color-brand-active);
}

.button:disabled {
    background: var(--color-border);
    color: var(--color-text-disabled);
}

.icon {
    stroke: currentColor;
}

.icon--disabled {
    color: var(--color-text-disabled);
}
</style>
