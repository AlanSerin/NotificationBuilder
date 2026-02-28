import type { NotificationType, Position, AnimationType } from '../types/notification'

export interface CardOption {
  value: string
  label: string
  icon?: string
}

export const TYPE_OPTIONS: CardOption[] = [
  { value: 'success', label: 'Success', icon: '✓' },
  { value: 'error', label: 'Error', icon: '✕' },
  { value: 'warning', label: 'Warning', icon: '⚠' },
  { value: 'info', label: 'Info', icon: 'ℹ' },
]

export const POSITION_OPTIONS: CardOption[] = [
  { value: 'top-left', label: 'TL' },
  { value: 'top-right', label: 'TR' },
  { value: 'bottom-left', label: 'BL' },
  { value: 'bottom-right', label: 'BR' },
]

export const ANIMATION_OPTIONS: CardOption[] = [
  { value: 'fade', label: 'Fade' },
  { value: 'slide', label: 'Slide' },
  { value: 'bounce', label: 'Bounce' },
]

export const TYPE_COLORS: Record<NotificationType, { bg: string; text: string }> = {
  success: { bg: '#22c55e', text: '#ffffff' },
  error: { bg: '#ef4444', text: '#ffffff' },
  warning: { bg: '#f59e0b', text: '#ffffff' },
  info: { bg: '#3b82f6', text: '#ffffff' },
}

export const TYPE_ICONS: Record<NotificationType, string> = {
  success: '✓',
  error: '✕',
  warning: '⚠',
  info: 'ℹ',
}
