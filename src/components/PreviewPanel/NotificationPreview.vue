<template>
    <div class="notification-preview">
        <div class="notification-preview__stage">
            <div class="notification-preview__toast" :style="{
                backgroundColor: config.backgroundColor,
                color: config.textColor,
            }">
                <span v-if="config.showIcon" class="notification-preview__icon">
                    {{ TYPE_ICONS[config.type] }}
                </span>
                <div class="notification-preview__body">
                    <p class="notification-preview__title">
                        {{ config.title || 'Notification Title' }}
                    </p>
                    <p class="notification-preview__message">
                        {{ config.message || 'Your message goes here.' }}
                    </p>
                </div>
                <button v-if="config.showCloseButton" class="notification-preview__close"
                    :style="{ color: config.textColor }">
                    ✕
                </button>
            </div>
        </div>

        <button class="btn btn--primary" @click="showNotification">
            Show Notification
        </button>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useNotificationStore } from '@/stores/notificationStore'
import { TYPE_ICONS } from '@/constants/notificationOptions'

const notificationStore = useNotificationStore()
const config = computed(() => notificationStore.configNotification)

const showNotification = () => {
    notificationStore.addNotification(config.value)
}
</script>

<style scoped lang="scss">
.notification-preview {
    display: flex;
    flex-direction: column;
    gap: $spacing-md;

    &__stage {
        background: $color-bg;
        border: 1px solid $color-border;
        border-radius: $radius-md;
        padding: $spacing-xl $spacing-lg;
        min-height: 180px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    &__toast {
        display: flex;
        align-items: flex-start;
        gap: $spacing-md;
        padding: $spacing-md $spacing-lg;
        border-radius: $radius-md;
        box-shadow: $shadow-lg;
        min-width: 280px;
        max-width: 380px;
        width: 100%;
    }

    &__icon {
        font-size: 1.1rem;
        flex-shrink: 0;
        margin-top: 2px;
        width: 20px;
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
</style>