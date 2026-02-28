import { setActivePinia, createPinia } from 'pinia'
import { usePresetStore } from '../stores/presetStore'
import type { NotificationConfig, Preset } from '../types/notification'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** A complete NotificationConfig fixture (id included, as the store strips it). */
const makeConfig = (overrides: Partial<NotificationConfig> = {}): NotificationConfig => ({
  id: 'fixture-id',
  type: 'success',
  title: 'Great job!',
  message: 'Your work has been saved.',
  duration: 3000,
  position: 'top-right',
  animation: 'fade',
  backgroundColor: '#22c55e',
  textColor: '#ffffff',
  showIcon: true,
  showCloseButton: true,
  ...overrides,
})

/** Reads the `presets` key from the mock localStorage and parses it. */
const readStorage = (): Preset[] => JSON.parse(localStorage.getItem('presets') ?? '[]')

// ---------------------------------------------------------------------------
// Suite
// ---------------------------------------------------------------------------

describe('presetStore', () => {
  // Fresh pinia + cleared localStorage before every test.
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  // -------------------------------------------------------------------------
  // addPreset
  // -------------------------------------------------------------------------

  describe('addPreset', () => {
    it('appends a preset with a generated id, correct name, and an ISO createdAt string', () => {
      const store = usePresetStore()

      store.addPreset(makeConfig(), 'My First Preset')

      expect(store.presets).toHaveLength(1)
      const preset = store.presets[0]

      expect(preset.id).toBeTruthy()
      expect(preset.name).toBe('My First Preset')
      // createdAt must be a valid ISO string
      expect(() => new Date(preset.createdAt).toISOString()).not.toThrow()
    })

    it('strips the notification `id` field from the saved config so presets stay reusable', () => {
      const store = usePresetStore()

      store.addPreset(makeConfig({ id: 'this-must-be-stripped' }), 'Stripped ID Test')

      const preset = store.presets[0]
      // The config stored inside the preset must NOT contain an `id` property.
      expect('id' in preset.config).toBe(false)
      // All other fields are preserved faithfully.
      expect(preset.config.type).toBe('success')
      expect(preset.config.backgroundColor).toBe('#22c55e')
    })

    it('serialises the new preset to localStorage immediately after adding', () => {
      const store = usePresetStore()

      store.addPreset(makeConfig(), 'Persisted Preset')

      const stored = readStorage()
      expect(stored).toHaveLength(1)
      expect(stored[0].name).toBe('Persisted Preset')
      expect('id' in stored[0].config).toBe(false) // same strip rule applies in storage
    })

    it('accumulates multiple presets without overwriting previous ones', () => {
      const store = usePresetStore()

      store.addPreset(makeConfig({ type: 'success' }), 'Success Preset')
      store.addPreset(makeConfig({ type: 'error' }), 'Error Preset')
      store.addPreset(makeConfig({ type: 'info' }), 'Info Preset')

      expect(store.presets).toHaveLength(3)
      expect(readStorage()).toHaveLength(3)
    })
  })

  // -------------------------------------------------------------------------
  // deletePreset
  // -------------------------------------------------------------------------

  describe('deletePreset', () => {
    it('removes only the preset matching the given id and leaves others intact', () => {
      const store = usePresetStore()

      store.addPreset(makeConfig(), 'To Delete')
      store.addPreset(makeConfig(), 'To Keep')
      expect(store.presets).toHaveLength(2)

      const idToDelete = store.presets[0].id
      const idToKeep = store.presets[1].id

      store.deletePreset(idToDelete)

      expect(store.presets).toHaveLength(1)
      expect(store.presets[0].id).toBe(idToKeep)
      expect(store.presets.find((p) => p.id === idToDelete)).toBeUndefined()
    })

    it('syncs the deletion to localStorage so storage stays consistent with the in-memory state', () => {
      const store = usePresetStore()

      store.addPreset(makeConfig(), 'Alpha')
      store.addPreset(makeConfig(), 'Beta')

      const idToDelete = store.presets[0].id
      store.deletePreset(idToDelete)

      const stored = readStorage()
      expect(stored).toHaveLength(1)
      expect(stored[0].name).toBe('Beta')
    })
  })

  // -------------------------------------------------------------------------
  // fetchPresets
  // -------------------------------------------------------------------------

  describe('fetchPresets', () => {
    it('hydrates the in-memory store from localStorage on demand', () => {
      // Seed localStorage before the store is used (simulates a page reload).
      const seeded: Omit<Preset, never>[] = [
        {
          id: 'seeded-id-1',
          name: 'Seeded Success',
          config: {
            type: 'success',
            title: 'Seeded',
            message: 'Pre-existing preset',
            duration: 4000,
            position: 'top-right',
            animation: 'slide',
            backgroundColor: '#22c55e',
            textColor: '#fff',
            showIcon: true,
            showCloseButton: true,
          },
          createdAt: new Date().toISOString(),
        },
      ]
      localStorage.setItem('presets', JSON.stringify(seeded))

      const store = usePresetStore()
      // Store starts empty — data is loaded lazily.
      expect(store.presets).toHaveLength(0)

      store.fetchPresets()

      expect(store.presets).toHaveLength(1)
      expect(store.presets[0].id).toBe('seeded-id-1')
      expect(store.presets[0].name).toBe('Seeded Success')
      expect(store.presets[0].config.type).toBe('success')
    })

    it('returns an empty array when localStorage contains no presets', () => {
      const store = usePresetStore()
      // localStorage is already clear from beforeEach.
      store.fetchPresets()
      expect(store.presets).toHaveLength(0)
    })
  })
})
