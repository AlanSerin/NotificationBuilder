<template>
    <div class="code-export">
        <p class="code-export__section-label">Code Export</p>
        <div class="code-export__block" v-html="highlightedCode" />
        <button class="btn btn--secondary code-export__copy-btn" @click="copyToClipboard">
            {{ copied ? '✓ Copied!' : '📋 Copy to Clipboard' }}
        </button>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useNotificationStore } from '@/stores/notificationStore'

const notificationStore = useNotificationStore()
const config = computed(() => notificationStore.configNotification)
const copied = ref(false)

const generatedCode = computed(() => {
    const { id: _id, ...exportConfig } = config.value
    return `const notification = ${JSON.stringify(exportConfig)};`
})

const highlightedCode = computed(() => {
    const escaped = generatedCode.value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')

    // Single-pass tokenizer — no chaining, no double-processing
    return escaped.replace(
        /\b(const)\s+(\w+)|("[^"]*")(?=:)|("[^"]*")|\b(true|false)\b|\b(\d+)\b/g,
        (_match, kw, varName, key, str, bool, num) => {
            if (kw) return `<span class="hl-kw">const</span> <span class="hl-var">${varName}</span>`
            if (key) return `<span class="hl-key">${key}</span>`
            if (str) return `<span class="hl-str">${str}</span>`
            if (bool) return `<span class="hl-bool">${bool}</span>`
            if (num) return `<span class="hl-num">${num}</span>`
            return _match
        },
    )
})

const copyToClipboard = async () => {
    try {
        await navigator.clipboard.writeText(generatedCode.value)
    } catch {
        // Clipboard API requires a secure context (HTTPS). execCommand is
        // deprecated but is the only synchronous fallback that still works
        // universally in sandboxed or non-HTTPS environments.
        const el = document.createElement('textarea')
        el.value = generatedCode.value
        document.body.appendChild(el)
        el.select()
        document.execCommand('copy')
        document.body.removeChild(el)
    } finally {
        copied.value = true
        setTimeout(() => { copied.value = false }, 2000)
    }
}
</script>

<style scoped lang="scss">
.code-export {
    display: flex;
    flex-direction: column;
    gap: $spacing-sm;

    &__section-label {
        font-size: $font-size-sm;
        font-weight: $font-weight-medium;
        color: $color-text-secondary;
    }

    &__copy-btn {
        font-size: $font-size-sm;
        align-self: stretch;
        width: fit-content;
    }

    &__block {
        background: #1e1e1e;
        border-radius: $radius-sm;
        padding: $spacing-md $spacing-lg;
        font-family: $font-family-mono;
        font-size: $font-size-sm;
        line-height: 1.7;
        white-space: normal;
        word-break: break-word;
        margin: 0;
        color: #d4d4d4;

        // const
        :deep(.hl-kw) {
            color: #569cd6;
        }

        // variable name
        :deep(.hl-var) {
            color: #9cdcfe;
        }

        // property key
        :deep(.hl-key) {
            color: #9cdcfe;
        }

        // string value
        :deep(.hl-str) {
            color: #ce9178;
        }

        // number
        :deep(.hl-num) {
            color: #b5cea8;
        }

        // boolean
        :deep(.hl-bool) {
            color: #569cd6;
        }
    }
}
</style>