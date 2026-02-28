<template>
    <div class="preset-list">
        <p class="preset-list__section-label">Saved Presets</p>

        <div v-if="presetStore.presets.length === 0" class="preset-list__empty">
            No presets saved yet.
        </div>

        <ul v-else class="preset-list__items">
            <li v-for="preset in presetStore.presets" :key="preset.id" class="preset-list__item">
                <div class="preset-list__item-left">
                    <div class="preset-list__item-color" :style="{ backgroundColor: preset.config.backgroundColor }">
                    </div>
                    <div class="preset-list__item-info">
                        <span class="preset-list__item-name">{{ preset.name }}</span>
                        <span class="preset-list__item-meta">
                            {{ durationLabel(preset.config.duration) }} · {{
                                preset.config.position }} · {{ preset.config.type }}
                        </span>
                    </div>

                </div>
                <div class="preset-list__item-actions">
                    <button class="btn btn--light" @click="loadPreset(preset)">Load</button>
                    <button class="btn btn--light" @click="presetStore.deletePreset(preset.id)">
                        Delete
                    </button>
                </div>
            </li>
        </ul>

        <div class="preset-list__save-row">
            <input v-model="newPresetName" class="form-input" type="text" placeholder="Preset name..."
                @keydown.enter="savePreset" />
            <button class="btn btn--primary" :disabled="!newPresetName.trim()" @click="savePreset">
                Save
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { usePresetStore } from '@/stores/presetStore'
import { useNotificationStore } from '@/stores/notificationStore'
import type { Preset } from '@/types/notification'

const presetStore = usePresetStore()
const notificationStore = useNotificationStore()

const newPresetName = ref('')

const savePreset = () => {
    if (!newPresetName.value.trim()) return
    presetStore.addPreset(notificationStore.configNotification, newPresetName.value.trim())
    newPresetName.value = ''
}

const loadPreset = (preset: Preset) => {
    notificationStore.loadConfig(preset.config)
}

const durationLabel = (duration: number) => {
    return duration === 0 ? 'Persistent' : `${duration / 1000}s`
}
</script>

<style scoped lang="scss">
.preset-list {
    display: flex;
    flex-direction: column;
    gap: $spacing-md;

    &__section-label {
        font-size: $font-size-sm;
        font-weight: $font-weight-medium;
        color: $color-text-secondary;
    }

    &__save-row {
        display: flex;
        gap: $spacing-sm;

        .form-input {
            flex: 1;
        }
    }

    &__empty {
        font-size: $font-size-sm;
        color: $color-text-muted;
        text-align: center;
        padding: $spacing-md 0;
    }

    &__items {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: $spacing-sm;
    }

    &__item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: $spacing-md;
        padding: $spacing-sm $spacing-md;
        border-radius: $radius-md;
        background: $color-bg;
    }

    &__item-left {
        display: flex;
        gap: $spacing-sm;
        align-items: center;
        min-width: 0;
    }

    &__item-info {
        display: flex;
        flex-direction: column;
        gap: $spacing-xs;
        min-width: 0;
    }

    &__item-name {
        font-size: $font-size-sm;
        font-weight: $font-weight-medium;
        color: $color-text-primary;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    &__item-meta {
        font-size: $font-size-xs;
        color: $color-text-muted;
        text-transform: capitalize;
    }

    &__item-actions {
        display: flex;
        gap: $spacing-xs;
        flex-shrink: 0;
    }
}

.preset-list__item-color {
    width: 12px;
    height: 12px;
    border-radius: $radius-full;
    flex-shrink: 0;
}
</style>