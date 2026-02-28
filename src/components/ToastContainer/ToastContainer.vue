<template>
    <Teleport to="body">
        <div v-for="position in POSITIONS" :key="position" :class="['toast-group', `toast-group--${position}`]">
            <ToastItem v-for="notification in notificationsByPosition[position]" :key="notification.id"
                :notification="notification" @close="notificationStore.removeNotification(notification.id)" />
        </div>
    </Teleport>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ToastItem from './ToastItem.vue'
import { useNotificationStore } from '@/stores/notificationStore'
import type { ActiveNotification, Position } from '@/types/notification'

const notificationStore = useNotificationStore()

const POSITIONS: Position[] = ['top-left', 'top-right', 'bottom-left', 'bottom-right']

const notificationsByPosition = computed(() => {
    const map = Object.fromEntries(
        POSITIONS.map((pos) => [pos, [] as ActiveNotification[]]),
    ) as Record<Position, ActiveNotification[]>

    for (const n of notificationStore.activeNotifications) {
        map[n.position].push(n)
    }
    return map
})
</script>

<style scoped lang="scss">
.toast-group {
    position: fixed;
    z-index: $z-toast;
    display: flex;
    flex-direction: column;
    gap: $spacing-sm;
    pointer-events: none;
    padding: $spacing-lg;

    &--top-left {
        top: 0;
        left: 0;
    }

    &--top-right {
        top: 0;
        right: 0;
    }

    &--bottom-left {
        bottom: 0;
        left: 0;
    }

    &--bottom-right {
        bottom: 0;
        right: 0;
    }

    // Bottom groups stack upward — newest on top
    &--bottom-left,
    &--bottom-right {
        flex-direction: column-reverse;
    }
}
</style>