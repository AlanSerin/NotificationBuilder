<template>
    <div class="color-picker">
        <label class="color-picker__label">{{ label }}</label>
        <div class="color-picker__input-group">
            <div class="color-picker__swatch" :style="{ backgroundColor: modelValue }" @click="colorInput?.click()" />
            <input ref="colorInput" type="color" class="color-picker__native" :value="modelValue"
                @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)" />
            <input type="text" class="color-picker__text" :value="modelValue"
                @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)" @blur="validateHex" />
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
    label: string
    modelValue: string
}>()

const emit = defineEmits<{
    'update:modelValue': [value: string]
}>()

const colorInput = ref<HTMLInputElement | null>(null)

const validateHex = (e: Event) => {
    const val = (e.target as HTMLInputElement).value
    const isValid = /^#[0-9A-Fa-f]{6}$/.test(val)
    if (!isValid) {
        emit('update:modelValue', props.modelValue)
    }
}
</script>

<style scoped lang="scss">
.color-picker {
    display: flex;
    flex-direction: column;
    gap: $spacing-xs;

    &__label {
        font-size: $font-size-sm;
        font-weight: $font-weight-medium;
    }

    &__input-group {
        display: flex;
        align-items: center;
        gap: $spacing-sm;
        border: 1px solid $color-border;
        border-radius: $radius-md;
        padding: 6px 10px;
    }

    &__swatch {
        width: 24px;
        height: 24px;
        border-radius: $radius-sm;
        cursor: pointer;
        border: 1px solid rgba(0, 0, 0, 0.1);
        flex-shrink: 0;
    }

    &__native {
        display: none;
    }

    &__text {
        border: none;
        outline: none;
        font-size: $font-size-sm;
        width: 80px;
        font-family: $font-family-mono;
        color: $color-text-primary;
        background: transparent;
    }
}
</style>