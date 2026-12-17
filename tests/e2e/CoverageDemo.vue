<script setup lang="ts">
import { ref } from 'vue';

import { URate } from '@uilo/kit-rate';

const score = ref(3);
const lastChange = ref('');

const onChange = (value: number): void => {
  lastChange.value = String(value);
};
</script>

<template>
  <section id="coverage" class="rate-coverage">
    <div id="cov-controlled">
      <URate v-model="score" label="覆盖受控评分" show-value @change="onChange" />
      <p id="cov-score">{{ score }}</p>
      <p id="cov-change">{{ lastChange || '无' }}</p>
    </div>
    <div id="cov-half">
      <URate :default-value="2.5" allow-half label="覆盖半星评分" />
    </div>
    <div id="cov-disabled">
      <URate :default-value="3" disabled label="覆盖禁用评分" />
    </div>
    <div id="cov-readonly">
      <URate :default-value="4.5" allow-half read-only label="覆盖只读评分" show-value />
    </div>
    <div id="cov-max">
      <URate :default-value="7" :max="10" label="覆盖十分制评分" show-value />
    </div>
  </section>
</template>

<style scoped>
.rate-coverage {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-4);
}
</style>
