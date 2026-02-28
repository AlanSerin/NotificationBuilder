<template>
    <Transition :name="transitionName" appear @after-leave="emit('close')">
        <div v-if="isVisible" class="toast"
            :style="{ backgroundColor: notification.backgroundColor, color: notification.textColor }">
            <div v-if="notification.duration > 0" class="toast__progress"
                :style="{ animationDuration: `${notification.duration}ms` }" />

            <span v-if="notification.showIcon" class="toast__icon">
                {{ TYPE_ICONS[notification.type] }}
            </span>

            <div class="toast__body">
                <p v-if="notification.title" class="toast__title">{{ notification.title }}</p>
                <p v-if="notification.message" class="toast__message">{{ notification.message }}</p>
            </div>

            <button v-if="notification.showCloseButton" class="toast__close" :style="{ color: notification.textColor }"
                @click="dismiss">
                ✕
            </button>
        </div>
    </Transition>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { ActiveNotification } from '@/types/notification'
import { TYPE_ICONS } from '@/constants/notificationOptions'

const props = defineProps<{
    notification: ActiveNotification
}>()

const emit = defineEmits<{
    (e: 'close'): void
}>()

const isVisible = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null

// Determine slide direction based on position
const transitionName = computed(() => {
    if (props.notification.animation === 'fade') return 'toast-fade'
    if (props.notification.animation === 'bounce') return 'toast-bounce'
    // slide: direction depends on which side
    return props.notification.position.endsWith('right')
        ? 'toast-slide-right'
        : 'toast-slide-left'
})

const dismiss = () => {
    if (timer) clearTimeout(timer)
    isVisible.value = false
}

onMounted(() => {
    // Trigger enter animation on next tick
    requestAnimationFrame(() => {
        isVisible.value = true
    })

    if (props.notification.duration > 0) {
        timer = setTimeout(dismiss, props.notification.duration)
    }
})

onUnmounted(() => {
    if (timer) clearTimeout(timer)
})
</script>

<style scoped lang="scss">
.toast {
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: $spacing-md;
    padding: $spacing-md $spacing-lg;
    border-radius: $radius-md;
    box-shadow: $shadow-lg;
    min-width: 280px;
    max-width: 380px;
    overflow: hidden;
    pointer-events: all;

    &__progress {
        position: absolute;
        bottom: 0;
        left: 0;
        height: 3px;
        width: 100%;
        background: rgba(255, 255, 255, 0.4);
        animation: toast-progress linear forwards;
        transform-origin: left;
    }

    &__icon {
        font-size: 1rem;
        flex-shrink: 0;
        margin-top: 2px;
        width: 18px;
        text-align: center;
    }

    &__body {
        flex: 1;
        min-width: 0;
    }

    &__title {
        font-size: $font-size-sm;
        font-weight: $font-weight-semibold;
        line-height: 1.4;
        margin-bottom: 2px;
    }

    &__message {
        font-size: $font-size-xs;
        opacity: 0.85;
        line-height: 1.5;
    }

    &__close {
        font-size: $font-size-sm;
        opacity: 0.7;
        flex-shrink: 0;
        padding: 0;
        line-height: 1;
        margin-top: 2px;

        &:hover {
            opacity: 1;
        }
    }
}

@keyframes toast-progress {
    from {
        width: 100%;
    }

    to {
        width: 0%;
    }
}

// ─── Fade ─────────────────────────────────────
.toast-fade-enter-active,
.toast-fade-leave-active {
    transition: opacity $transition-base, transform $transition-base;
}

.toast-fade-enter-from,
.toast-fade-leave-to {
    opacity: 0;
    transform: scale(0.96);
}

// ─── Slide from right ─────────────────────────
.toast-slide-right-enter-active,
.toast-slide-right-leave-active {
    transition: opacity $transition-base, transform $transition-base;
}

.toast-slide-right-enter-from,
.toast-slide-right-leave-to {
    opacity: 0;
    transform: translateX(110%);
}

// ─── Slide from left ──────────────────────────
.toast-slide-left-enter-active,
.toast-slide-left-leave-active {
    transition: opacity $transition-base, transform $transition-base;
}

.toast-slide-left-enter-from,
.toast-slide-left-leave-to {
    opacity: 0;
    transform: translateX(-110%);
}

// ─── Bounce ───────────────────────────────────
.toast-bounce-enter-active {
    animation: toast-bounce-in 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.toast-bounce-leave-active {
    transition: opacity 0.2s ease, transform 0.2s ease;
}

.toast-bounce-leave-to {
    opacity: 0;
    transform: scale(0.8);
}

@keyframes toast-bounce-in {
    from {
        opacity: 0;
        transform: scale(0.6);
    }

    to {
        opacity: 1;
        transform: scale(1);
    }
}
</style>