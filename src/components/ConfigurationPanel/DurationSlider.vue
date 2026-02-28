<template>
    <div class="duration-slider">
        <div class="duration-slider__header">
            <label class="form-label">Duration</label>
        </div>

        <div class="duration-slider__range-row">
            <input class="duration-slider__range" type="range" min="1000" max="10000" step="1000"
                :value="isPersistent ? lastNonZero : modelValue" :disabled="isPersistent" @input="onSliderInput" />
            <span class="duration-slider__value">{{ displayValue }}</span>
        </div>

        <label class="duration-slider__persistent">
            <input type="checkbox" :checked="isPersistent" @change="togglePersistent" />
            Persistent (no auto-dismiss)
        </label>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
    modelValue: number
}>()

const emit = defineEmits<{
    (e: 'update:modelValue', value: number): void
}>()

// Remember last non-zero value so toggling persistent off restores it
const lastNonZero = ref(props.modelValue || 3000)

const isPersistent = computed(() => props.modelValue === 0)

const displayValue = computed(() => {
    if (isPersistent.value) return 'Persistent'
    return `${props.modelValue / 1000}s`
})

const onSliderInput = (event: Event) => {
    const val = Number((event.target as HTMLInputElement).value)
    lastNonZero.value = val
    emit('update:modelValue', val)
}

const togglePersistent = () => {
    if (isPersistent.value) {
        emit('update:modelValue', lastNonZero.value)
    } else {
        lastNonZero.value = props.modelValue
        emit('update:modelValue', 0)
    }
}
</script>

<style scoped lang="scss">
.duration-slider {
    display: flex;
    flex-direction: column;
    gap: $spacing-sm;

    &__header {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    &__range-row {
        display: flex;
        align-items: center;
        gap: $spacing-sm;
    }

    &__value {
        font-size: $font-size-sm;
        font-weight: $font-weight-semibold;
        color: $color-primary;
        background: rgba($color-primary, 0.08);
        padding: 2px 10px;
        border-radius: $radius-full;
    }

    &__range {
        flex: 1;
        accent-color: $color-primary;
        cursor: pointer;

        &:disabled {
            opacity: 0.4;
            cursor: not-allowed;
        }
    }

    &__persistent {
        display: inline-flex;
        align-items: center;
        gap: $spacing-sm;
        font-size: $font-size-sm;
        color: $color-text-secondary;
        cursor: pointer;
        user-select: none;

        input[type='checkbox'] {
            width: 14px;
            height: 14px;
            accent-color: $color-primary;
            cursor: pointer;
        }
    }
}
</style>