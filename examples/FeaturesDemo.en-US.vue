<script setup lang="ts">
import { ref } from 'vue';

import { URate } from '@uilo/kit-rate';

const lastChange = ref('');

const onChange = (value: number): void => {
  lastChange.value = String(value);
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Read-only and disabled</h3>
      <URate :default-value="4.5" allow-half read-only label="Read-only rating" show-value />
      <URate :default-value="3" disabled label="Disabled rating" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom maximum and events</h3>
      <URate :default-value="7" :max="10" label="Ten-point rating" show-value @change="onChange" />
      <p class="hint">Last change: {{ lastChange || 'none' }}</p>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 var(--uilo-size-240);
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
