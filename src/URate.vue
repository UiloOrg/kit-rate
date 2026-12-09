<script lang="ts">
/** 评分尺寸。
 * @en Rate size. */
export type RateSize = 'sm' | 'md' | 'lg';

/** 评分属性。
 * @en Rate props. */
export interface Props {
  /** 当前分值；传入时受控。
   * @en Current rating; controlled when provided. */
  modelValue?: number;
  /**
   * 非受控时的初始分值。
   * @default 0
   * @en Initial rating when uncontrolled.
   */
  defaultValue?: number;
  /**
   * 最大分值。
   * @default 5
   * @en Maximum rating.
   */
  max?: number;
  /**
   * 是否允许半星。
   * @default false
   * @en Whether half values are allowed.
   */
  allowHalf?: boolean;
  /**
   * 是否禁用。
   * @default false
   * @en Whether the rating is disabled.
   */
  disabled?: boolean;
  /**
   * 是否只读。
   * @default false
   * @en Whether the rating is read-only.
   */
  readOnly?: boolean;
  /**
   * 尺寸。
   * @default 'md'
   * @en Size.
   */
  size?: RateSize;
  /** 评分的无障碍名称。
   * @en Accessible name for the rating. */
  label?: string;
  /**
   * 是否在星星后显示当前分值。
   * @default false
   * @en Whether to show the current value after the stars.
   */
  showValue?: boolean;
}

/** 评分事件。
 * @en Rate events. */
export interface Emits {
  /** 分值变化。
   * @en Emitted when the rating changes. */
  'update:modelValue': [value: number];
  /** 用户操作后的分值。
   * @en Emitted with the rating after user interaction. */
  change: [value: number];
}
</script>

<script setup lang="ts">
import { useComponentProps, useComponentSize, useInputMode } from '@uilo/kit-config';
import { computed, ref } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
  size: 'md',
  defaultValue: 0,
  max: 5,
  allowHalf: false,
  disabled: false,
  readOnly: false,
  label: '',
  showValue: false,
});
const emit = defineEmits<Emits>();
const props = useComponentProps('URate', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'] as const, 'URate');
const inputMode = useInputMode();
const halfAllowed = computed(() => props.allowHalf && !inputMode.value.coarsePointer);

const inner = ref(props.defaultValue);
const controlled = computed(() => props.modelValue !== undefined);
const current = computed(() => (controlled.value ? (props.modelValue ?? 0) : inner.value));
const hoverValue = ref<number | null>(null);
const displayValue = computed(() => hoverValue.value ?? current.value);

const stars = computed(() => Array.from({ length: Math.max(1, props.max) }, (_, i) => i + 1));

const percent = (index: number): number =>
  halfAllowed.value
    ? Math.min(1, Math.max(0, displayValue.value - index)) * 100
    : displayValue.value > index
      ? 100
      : 0;

const setValue = (value: number): void => {
  if (props.disabled || props.readOnly) return;
  const next = Math.min(props.max, Math.max(0, value));
  if (!controlled.value) inner.value = next;
  emit('update:modelValue', next);
  emit('change', next);
};

const onClick = (event: MouseEvent, value: number): void => {
  if (props.disabled || props.readOnly) return;
  let next = value;
  if (halfAllowed.value) {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    if (event.clientX - rect.left < rect.width / 2) next = value - 0.5;
  }
  setValue(next);
};

const onHover = (value: number): void => {
  if (props.disabled || props.readOnly) return;
  hoverValue.value = value;
};

const onLeave = (): void => {
  hoverValue.value = null;
};

const onKeydown = (event: KeyboardEvent): void => {
  if (props.disabled || props.readOnly) return;
  const step = halfAllowed.value ? 0.5 : 1;
  if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
    event.preventDefault();
    setValue(current.value + step);
    return;
  }
  if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
    event.preventDefault();
    setValue(current.value - step);
    return;
  }
  if (event.key === 'Home') {
    event.preventDefault();
    setValue(0);
    return;
  }
  if (event.key === 'End') {
    event.preventDefault();
    setValue(props.max);
  }
};
</script>

<template>
  <div
    class="u-rate"
    :class="[`u-rate--${resolvedSize}`, { 'is-disabled': disabled, 'is-readonly': readOnly }]"
    role="slider"
    :aria-label="label || undefined"
    :aria-valuemin="0"
    :aria-valuemax="max"
    :aria-valuenow="current"
    :aria-disabled="disabled ? 'true' : undefined"
    :aria-readonly="readOnly ? 'true' : undefined"
    :tabindex="disabled ? -1 : 0"
    @keydown="onKeydown"
    @mouseleave="onLeave"
  >
    <span
      v-for="(star, index) in stars"
      :key="star"
      class="u-rate__star"
      @click="onClick($event, star)"
      @mouseenter="onHover(star)"
    >
      <svg class="u-rate__icon u-rate__icon--empty" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linejoin="round"
        />
      </svg>
      <span class="u-rate__fill" :style="{ width: `${percent(index)}%` }">
        <svg class="u-rate__icon u-rate__icon--filled" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"
            fill="currentColor"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
        </svg>
      </span>
    </span>
    <span v-if="showValue" class="u-rate__value">{{ current }}</span>
  </div>
</template>

<style scoped>
.u-rate {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
  color: var(--uilo-color-border-strong);
  font-family: var(--uilo-font-sans);
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}

.u-rate.is-disabled,
.u-rate.is-readonly {
  cursor: default;
}

.u-rate.is-disabled {
  opacity: 0.5;
}

.u-rate__star {
  position: relative;
  display: inline-flex;
  width: var(--uilo-size-20);
  height: var(--uilo-size-20);
}

.u-rate--sm .u-rate__star {
  width: var(--uilo-size-16);
  height: var(--uilo-size-16);
}

.u-rate--lg .u-rate__star {
  width: var(--uilo-size-24);
  height: var(--uilo-size-24);
}

.u-rate__icon {
  width: 100%;
  height: 100%;
}

.u-rate__fill {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  overflow: hidden;
  color: var(--uilo-color-state-warning);
}

.u-rate__fill .u-rate__icon {
  width: var(--uilo-size-20);
  height: var(--uilo-size-20);
}

.u-rate--sm .u-rate__fill .u-rate__icon {
  width: var(--uilo-size-16);
  height: var(--uilo-size-16);
}

.u-rate--lg .u-rate__fill .u-rate__icon {
  width: var(--uilo-size-24);
  height: var(--uilo-size-24);
}

.u-rate__value {
  margin-inline-start: var(--uilo-space-1);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

@media (pointer: coarse) {
  .u-rate__star,
  .u-rate--sm .u-rate__star,
  .u-rate--lg .u-rate__star {
    align-items: center;
    justify-content: center;
    width: var(--uilo-control-height-touch-min);
    height: var(--uilo-control-height-touch-min);
  }

  .u-rate__fill {
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
