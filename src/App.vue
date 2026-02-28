<template>
  <div class="app-container">
    <header class="page-header">
      <h1>Toast Notification Builder</h1>
    </header>
    <main class="page-content">
      <ConfigurationPanel />
      <PreviewPanel />
    </main>
    <ToastContainer />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import ConfigurationPanel from './components/ConfigurationPanel/ConfigurationPanel.vue'
import PreviewPanel from './components/PreviewPanel/PreviewPanel.vue'
import ToastContainer from './components/ToastContainer/ToastContainer.vue'
import { usePresetStore } from './stores/presetStore'

const { fetchPresets } = usePresetStore()

onMounted(fetchPresets)
</script>

<style scoped lang="scss">
.app-container {

  .page-header {
    padding: $spacing-md $spacing-xl;
    background: $color-surface;
    border-bottom: 1px solid $color-border;
    box-shadow: $shadow-sm;

    h1 {
      font-size: $font-size-xl;
      font-weight: $font-weight-semibold;
      color: $color-text-primary;
    }
  }

  .page-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: $spacing-lg;
    padding: $spacing-lg;
    align-items: start;
    max-width: 1400px;
    width: 100%;
    margin: 0 auto;
    box-sizing: border-box;
  }
}
</style>
