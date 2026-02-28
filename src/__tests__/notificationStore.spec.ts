import { setActivePinia, createPinia } from 'pinia'
import { nextTick } from 'vue'
import { useNotificationStore } from '../stores/notificationStore'
import type { NotificationConfig } from '../types/notification'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** A full NotificationConfig fixture with sensible defaults. */
const makeConfig = (overrides: Partial<NotificationConfig> = {}): NotificationConfig => ({
  id: '',
  type: 'success',
  title: 'Success!',
  message: 'Your changes have been saved.',
  duration: 3000,
  position: 'top-right',
  animation: 'fade',
  backgroundColor: '#22c55e',
  textColor: '#ffffff',
  showIcon: true,
  showCloseButton: true,
  ...overrides,
})

// ---------------------------------------------------------------------------
// Suite
// ---------------------------------------------------------------------------

describe('notificationStore', () => {
  // Spin up a fresh Pinia instance before every test so stores don't bleed
  // state across test cases.
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  // -------------------------------------------------------------------------
  // addNotification
  // -------------------------------------------------------------------------

  describe('addNotification', () => {
    it('appends an ActiveNotification with a generated id and a numeric createdAt timestamp', () => {
      const store = useNotificationStore()
      const config = makeConfig()
      const before = Date.now()

      store.addNotification(config)

      expect(store.activeNotifications).toHaveLength(1)

      const notification = store.activeNotifications[0]

      // A UUID was generated and is not the empty string passed in.
      expect(notification.id).toBeTruthy()
      expect(notification.id).not.toBe(config.id)

      // createdAt is a numeric Unix timestamp produced at call time.
      expect(typeof notification.createdAt).toBe('number')
      expect(notification.createdAt).toBeGreaterThanOrEqual(before)
      expect(notification.createdAt).toBeLessThanOrEqual(Date.now())

      // All config fields are forwarded as-is.
      expect(notification.type).toBe('success')
      expect(notification.title).toBe('Success!')
      expect(notification.backgroundColor).toBe('#22c55e')
    })

    it('stacks multiple notifications — each call appends a distinct entry', () => {
      const store = useNotificationStore()

      store.addNotification(makeConfig({ title: 'First' }))
      store.addNotification(makeConfig({ title: 'Second' }))
      store.addNotification(makeConfig({ title: 'Third' }))

      expect(store.activeNotifications).toHaveLength(3)

      const ids = store.activeNotifications.map((n) => n.id)
      const uniqueIds = new Set(ids)
      expect(uniqueIds.size).toBe(3) // every notification receives a distinct UUID
    })
  })

  // -------------------------------------------------------------------------
  // removeNotification
  // -------------------------------------------------------------------------

  describe('removeNotification', () => {
    it('removes only the notification whose id matches, leaving all others intact', () => {
      const store = useNotificationStore()

      store.addNotification(makeConfig())
      store.addNotification(makeConfig())
      expect(store.activeNotifications).toHaveLength(2)

      const idToRemove = store.activeNotifications[0].id
      const idToKeep = store.activeNotifications[1].id

      store.removeNotification(idToRemove)

      expect(store.activeNotifications).toHaveLength(1)
      expect(store.activeNotifications[0].id).toBe(idToKeep)
      expect(store.activeNotifications.find((n) => n.id === idToRemove)).toBeUndefined()
    })

    it('is a no-op when the id does not exist in activeNotifications', () => {
      const store = useNotificationStore()
      store.addNotification(makeConfig())

      store.removeNotification('non-existent-id')

      // Original notification is untouched.
      expect(store.activeNotifications).toHaveLength(1)
    })
  })

  // -------------------------------------------------------------------------
  // loadConfig
  // -------------------------------------------------------------------------

  describe('loadConfig', () => {
    it('merges the new config into configNotification and assigns an empty id', () => {
      const store = useNotificationStore()

      const newConfig = makeConfig({
        type: 'error',
        title: 'Payment failed',
        message: 'Please check your card details.',
        backgroundColor: '#ef4444',
        position: 'bottom-left',
      })
      // loadConfig receives Omit<NotificationConfig, 'id'>
      const { id: _id, ...configWithoutId } = newConfig

      store.loadConfig(configWithoutId)

      expect(store.configNotification.type).toBe('error')
      expect(store.configNotification.title).toBe('Payment failed')
      expect(store.configNotification.backgroundColor).toBe('#ef4444')
      expect(store.configNotification.position).toBe('bottom-left')
      // id is always reset to an empty string during preset loading
      expect(store.configNotification.id).toBe('')
    })

    it('sets isLoadingPreset to true synchronously, then resets it to false after the next tick', async () => {
      const store = useNotificationStore()
      const { id: _id, ...configWithoutId } = makeConfig({ type: 'warning' })

      store.loadConfig(configWithoutId)

      // Synchronously, the flag is true — watchers that fire during this tick
      // will see it and skip their auto-fill side-effects.
      expect(store.isLoadingPreset).toBe(true)

      // After Vue processes the queue, the flag is cleared.
      await nextTick()

      expect(store.isLoadingPreset).toBe(false)
    })
  })
})
