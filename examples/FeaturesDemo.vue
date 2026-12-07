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
      <h3 class="demo-item__title">只读与禁用</h3>
      <URate :default-value="4.5" allow-half read-only label="只读评分" show-value />
      <URate :default-value="3" disabled label="禁用评分" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义上限与事件</h3>
      <URate :default-value="7" :max="10" label="十分制评分" show-value @change="onChange" />
      <p class="hint">最近变化：{{ lastChange || '无' }}</p>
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
