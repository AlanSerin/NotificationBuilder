<template>
    <section class="card">
        <div class="card__header">
            <h3>Configuration</h3>
        </div>
        <div class="card__body">
            <CardSelector v-model="currentConfig.type" label="Type" :options="TYPE_OPTIONS" />

            <div class="form-group">
                <label class="form-label" for="title">Title</label>
                <input v-model="currentConfig.title" class="form-input" type="text" name="title" id="title" />
            </div>

            <div class="form-group">
                <label class="form-label" for="message">Message</label>
                <textarea v-model="currentConfig.message" class="form-input" name="message" id="message" />
            </div>

            <DurationSlider v-model="currentConfig.duration" />

            <CardSelector v-model="currentConfig.position" label="Position" :options="POSITION_OPTIONS" />

            <div class="form-row">
                <ColorPicker v-model="currentConfig.backgroundColor" label="Background" />
                <ColorPicker v-model="currentConfig.textColor" label="Text Color" />
            </div>

            <div class="form-group">
                <label class="form-label">Options</label>
                <div class="checkbox-group">
                    <label class="checkbox-label">
                        <input type="checkbox" v-model="currentConfig.showIcon" />
                        Show Icon
                    </label>
                    <label class="checkbox-label">
                        <input type="checkbox" v-model="currentConfig.showCloseButton" />
                        Show Close Button
                    </label>
                </div>
            </div>

            <CardSelector v-model="currentConfig.animation" label="Animation" :options="ANIMATION_OPTIONS" />
        </div>
    </section>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue';
import CardSelector from '../common/CardSelector.vue';
import ColorPicker from '../common/ColorPicker.vue';
import DurationSlider from './DurationSlider.vue';
import { useNotificationStore } from '@/stores/notificationStore';
import { TYPE_OPTIONS, POSITION_OPTIONS, ANIMATION_OPTIONS, TYPE_COLORS } from '@/constants/notificationOptions';

const notificationStore = useNotificationStore();
const currentConfig = computed(() => notificationStore.configNotification);

// Auto-fill type-based default colors when user changes the type
watch(
    () => currentConfig.value.type,
    (newType) => {
        if (notificationStore.isLoadingPreset) return
        currentConfig.value.backgroundColor = TYPE_COLORS[newType].bg;
        currentConfig.value.textColor = TYPE_COLORS[newType].text;
    }
);
</script>