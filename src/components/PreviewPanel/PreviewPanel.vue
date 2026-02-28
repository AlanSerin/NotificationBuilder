<template>
    <section class="card">
        <div class="card__header">
            <h3>Preview</h3>
        </div>
        <div class="card__body">
            <NotificationPreview />
            <PresetList />
            <CodeExport />
        </div>
    </section>
</template>

<script setup lang="ts">
import PresetList from './PresetList.vue';
import NotificationPreview from './NotificationPreview.vue';
import CodeExport from './CodeExport.vue';
</script>