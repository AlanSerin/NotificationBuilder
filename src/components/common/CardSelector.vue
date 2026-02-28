<template>
    <div>
        <label class="selector-label">{{ label }}</label>
        <div class="selector-container">
            <div @click="updateValue(option.value)" v-for="option in options" :key="option.value"
                class="selector-option" :class="[
                    { 'selector-option--selected': option.value === modelValue },
                    { 'selector-option--with-icon': !!option.icon },
                    `selector-option--${option.value}`,
                ]">
                <span v-if="option.icon" class="selector-option__icon">{{ option.icon }}</span>
                <span class="selector-option__label">{{ option.label }}</span>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { CardOption } from '@/constants/notificationOptions'

defineProps<{
    label: string
    options: CardOption[]
    modelValue: string
}>()

const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void
}>()

const updateValue = (value: string) => {
    emit('update:modelValue', value)
}
</script>

<style scoped lang="scss">
.selector-label {
    display: block;
    font-size: $font-size-sm;
    font-weight: $font-weight-medium;
    color: $color-text-secondary;
    margin-bottom: $spacing-xs;
}

.selector-container {
    display: flex;
    flex-wrap: wrap;
    gap: $spacing-sm;
}

.selector-option {
    display: inline-flex;
    flex-direction: row;
    align-items: center;
    gap: 6px;
    padding: 6px 14px;

    &--with-icon {
        flex-direction: column;
        gap: 4px;
        padding: 10px 14px;
    }

    &__icon {
        font-size: 1rem;
        line-height: 1;
    }

    &__label {
        font-size: $font-size-xs;
    }

    border-radius: $radius-md;
    border: 1px solid $color-border;
    font-size: $font-size-sm;
    font-weight: $font-weight-medium;
    color: $color-text-secondary;
    background: $color-surface;
    cursor: pointer;
    transition: border-color $transition-fast,
    color $transition-fast,
    background $transition-fast;
    user-select: none;
    flex-grow: 1;
    justify-content: center;

    &:hover {
        border-color: $color-primary;
        color: $color-primary;
    }

    &--selected {
        border-color: $color-primary;
        background: $color-primary;
        color: #fff;

        &:hover {
            background: $color-primary-hover;
            border-color: $color-primary-hover;
            color: #fff;
        }
    }

    // Per-type status color variants
    $types: (
        'success': $color-success,
        'error': $color-error,
        'warning': $color-warning,
        'info': $color-info,
    );

@each $type, $color in $types {
    &--#{$type} {
        .selector-option__icon {
            color: $color;
        }

        &:not(.selector-option--selected):hover {
            border-color: $color;
            color: $color;
        }

        &.selector-option--selected {
            background: $color;
            border-color: $color;

            .selector-option__icon {
                color: #fff;
            }

            &:hover {
                background: darken($color, 8%);
                border-color: darken($color, 8%);
            }
        }
    }
}
}
</style>