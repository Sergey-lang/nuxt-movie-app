<script setup lang="ts">
import { nextTick, ref, watch } from 'vue';

const props = defineProps<{
    isOpened: boolean;
    text: string;
}>();

const emit = defineEmits<{
    ok: [];
    cancel: [];
}>();

const dialog = ref<HTMLDivElement | null>(null);
let triggerElement: HTMLElement | null = null;

watch(
    () => props.isOpened,
    async (isOpened) => {
        if (isOpened) {
            triggerElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
            await nextTick();
            dialog.value?.focus();
        } else {
            triggerElement?.focus();
            triggerElement = null;
        }
    },
);

const cancel = () => emit('cancel');
</script>

<template>
    <Teleport to="body">
        <Transition name="fade">
            <div
                v-if="isOpened"
                class="cover"
                role="presentation"
                @click.self="cancel"
                @keydown.esc="cancel"
            >
                <div
                    ref="dialog"
                    class="popup"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="confirm-title"
                    tabindex="-1"
                >
                    <p id="confirm-title">{{ text }}</p>
                    <div class="popup-actions">
                        <Button @click="emit('ok')">Yes</Button>
                        <Button variant="secondary" @click="cancel">No</Button>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<style scoped>
.cover {
    position: fixed;
    inset: 0;
    z-index: var(--z-index-overlay);
    background-color: var(--color-overlay);
    display: flex;
    align-items: center;
    justify-content: center;
}

.popup {
    padding: var(--space-2xl);
    border-radius: var(--radius-2xl);
    background: var(--color-surface);
}

.popup-actions {
    margin-top: var(--space-md);
    display: flex;
    justify-content: center;
    gap: var(--space-xs);
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity var(--duration-normal) var(--easing-standard);
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
