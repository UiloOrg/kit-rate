<script setup lang="ts">
import { ref } from 'vue';

import { URate } from '@uilo/kit-rate';

const score = ref(3.5);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">基础与受控</h3>
      <URate v-model="score" label="满意度" show-value />
      <p class="hint">当前评分：{{ score }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">半星</h3>
      <URate :default-value="2.5" allow-half label="半星评分" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">尺寸</h3>
      <URate :default-value="4" size="sm" label="小尺寸评分" />
      <URate :default-value="4" size="lg" label="大尺寸评分" />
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
  flex: 1 1 calc(200 * var(--uilo-unit));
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
