<script setup lang="ts">
import { ref } from 'vue';

import { URate } from '@uilo/kit-rate';

const score = ref(3.5);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic and controlled</h3>
      <URate v-model="score" label="Satisfaction" show-value />
      <p class="hint">Current rating: {{ score }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Half stars</h3>
      <URate :default-value="2.5" allow-half label="Half-star rating" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Sizes</h3>
      <URate :default-value="4" size="sm" label="Small rating" />
      <URate :default-value="4" size="lg" label="Large rating" />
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
