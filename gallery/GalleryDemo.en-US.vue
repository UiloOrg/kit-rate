<script setup lang="ts">
import { URate } from '@uilo/kit-rate';
</script>

<template>
  <div class="gallery-demo">
    <URate :default-value="4" size="sm" label="Rating" />
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  width: calc(180 * var(--uilo-unit));
  padding: var(--uilo-space-3);
  background: var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-lg);
  box-shadow: var(--uilo-shadow-sm);
}
</style>
