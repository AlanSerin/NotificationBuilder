import { defineStore } from 'pinia'
import { ref } from 'vue'
import { type Preset, type NotificationConfig } from '../types/notification'

export const usePresetStore = defineStore('preset', () => {
  const presets = ref<Preset[]>([])

  const fetchPresets = () => {
    const stored = localStorage.getItem('presets')
    presets.value = stored ? (JSON.parse(stored) as Preset[]) : []
  }

  const addPreset = (config: NotificationConfig, name: string) => {
    const { id: _id, ...configWithoutId } = config
    const preset: Preset = {
      id: crypto.randomUUID(),
      name,
      config: configWithoutId,
      createdAt: new Date().toISOString(),
    }
    presets.value.push(preset)
    localStorage.setItem('presets', JSON.stringify(presets.value))
  }

  const deletePreset = (presetId: string) => {
    presets.value = presets.value.filter((p) => p.id !== presetId)
    localStorage.setItem('presets', JSON.stringify(presets.value))
  }

  return {
    presets,
    fetchPresets,
    addPreset,
    deletePreset,
  }
})
