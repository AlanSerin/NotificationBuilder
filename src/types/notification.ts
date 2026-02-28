export type NotificationType = 'success' | 'error' | 'warning' | 'info'

export type AnimationType = 'fade' | 'slide' | 'bounce'

export type Position = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

export interface NotificationConfig {
  id: string
  type: NotificationType
  title: string
  message: string
  duration: number // in milliseconds, 0 = persistent
  position: Position
  animation: AnimationType
  backgroundColor: string
  textColor: string
  showIcon: boolean
  showCloseButton: boolean
}

export interface ActiveNotification extends NotificationConfig {
  createdAt: number
}

export interface Preset {
  id: string
  name: string
  config: Omit<NotificationConfig, 'id'>
  createdAt: string
}
