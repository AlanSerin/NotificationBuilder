import { defineStore } from 'pinia'
import { ref, nextTick } from 'vue'
import { type ActiveNotification, type NotificationConfig } from '../types/notification'

export const useNotificationStore = defineStore('notification', () => {
  const activeNotifications = ref<ActiveNotification[]>([])
  const isLoadingPreset = ref(false)
  const configNotification = ref<NotificationConfig>({
    id: '',
    type: 'success',
    title: 'Success!',
    message: 'Your changes have been saved successfully.',
    duration: 3000,
    position: 'top-right',
    animation: 'fade',
    backgroundColor: '#22c55e',
    textColor: '#ffffff',
    showIcon: true,
    showCloseButton: true,
  })

  const addNotification = (notification: NotificationConfig) => {
    const newNotification: ActiveNotification = {
      ...notification,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    }
    activeNotifications.value.push(newNotification)
  }

  const removeNotification = (id: string) => {
    activeNotifications.value = activeNotifications.value.filter((n) => n.id !== id)
  }

  const loadConfig = (config: Omit<NotificationConfig, 'id'>) => {
    isLoadingPreset.value = true
    configNotification.value = {
      ...config,
      id: '',
    }
    // Reset flag after watchers have had a chance to fire
    nextTick(() => {
      isLoadingPreset.value = false
    })
  }

  return {
    activeNotifications,
    isLoadingPreset,
    configNotification,
    addNotification,
    removeNotification,
    loadConfig,
  }
})
