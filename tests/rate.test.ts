import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { URate } from '../src';

const mockRect = (element: HTMLElement): void => {
  element.getBoundingClientRect = () =>
    ({ left: 0, top: 0, width: 100, height: 20, right: 100, bottom: 20 }) as DOMRect;
};

describe('URate', () => {
  it('按 max 渲染星星并建立滑块语义', () => {
    const wrapper = mount(URate, { props: { max: 5, defaultValue: 3, label: '满意度' } });
    expect(wrapper.findAll('.u-rate__star')).toHaveLength(5);
    expect(wrapper.attributes('role')).toBe('slider');
    expect(wrapper.attributes('aria-label')).toBe('满意度');
    expect(wrapper.attributes('aria-valuenow')).toBe('3');
    expect(wrapper.attributes('aria-valuemax')).toBe('5');
  });

  it('点击星星设置分值', async () => {
    const wrapper = mount(URate, { props: { defaultValue: 1 } });
    await wrapper.findAll('.u-rate__star')[3].trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([4]);
    expect(wrapper.emitted('change')?.at(-1)).toEqual([4]);
  });

  it('允许半星时点击左半区设置 .5', async () => {
    const wrapper = mount(URate, { props: { defaultValue: 1, allowHalf: true } });
    const star = wrapper.findAll<HTMLElement>('.u-rate__star')[3];
    mockRect(star.element);
    await star.trigger('click', { clientX: 30 });
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([3.5]);
  });

  it('键盘按步长调整分值', async () => {
    const whole = mount(URate, { props: { defaultValue: 2 } });
    await whole.trigger('keydown', { key: 'ArrowRight' });
    expect(whole.emitted('update:modelValue')?.at(-1)).toEqual([3]);
    await whole.trigger('keydown', { key: 'End' });
    expect(whole.emitted('update:modelValue')?.at(-1)).toEqual([5]);
    await whole.trigger('keydown', { key: 'Home' });
    expect(whole.emitted('update:modelValue')?.at(-1)).toEqual([0]);

    const half = mount(URate, { props: { defaultValue: 2, allowHalf: true } });
    await half.trigger('keydown', { key: 'ArrowRight' });
    expect(half.emitted('update:modelValue')?.at(-1)).toEqual([2.5]);
  });

  it('只读与禁用不响应交互', async () => {
    const readOnly = mount(URate, { props: { defaultValue: 3, readOnly: true } });
    await readOnly.findAll('.u-rate__star')[4].trigger('click');
    expect(readOnly.emitted('update:modelValue')).toBeUndefined();
    expect(readOnly.attributes('aria-readonly')).toBe('true');

    const disabled = mount(URate, { props: { defaultValue: 3, disabled: true } });
    await disabled.findAll('.u-rate__star')[4].trigger('click');
    expect(disabled.emitted('update:modelValue')).toBeUndefined();
    expect(disabled.attributes('tabindex')).toBe('-1');
  });

  it('受控时不在内部修改分值', async () => {
    const wrapper = mount(URate, { props: { modelValue: 2 } });
    await wrapper.findAll('.u-rate__star')[4].trigger('click');
    expect(wrapper.attributes('aria-valuenow')).toBe('2');
  });

  it('显示当前分值与填充比例', () => {
    const wrapper = mount(URate, {
      props: { defaultValue: 3.5, allowHalf: true, showValue: true },
    });
    expect(wrapper.find('.u-rate__value').text()).toBe('3.5');
    const fills = wrapper.findAll<HTMLElement>('.u-rate__fill');
    expect(fills[0].attributes('style')).toContain('width: 100%');
    expect(fills[3].attributes('style')).toContain('width: 50%');
  });

  it('悬停预览分值并在移出后恢复', async () => {
    const wrapper = mount(URate, { props: { defaultValue: 2 } });
    const fills = wrapper.findAll<HTMLElement>('.u-rate__fill');
    await wrapper.findAll('.u-rate__star')[4].trigger('mouseenter');
    expect(fills[3].attributes('style')).toContain('width: 100%');
    expect(wrapper.attributes('aria-valuenow')).toBe('2');

    await wrapper.trigger('mouseleave');
    expect(fills[3].attributes('style')).toContain('width: 0%');
    expect(fills[1].attributes('style')).toContain('width: 100%');
  });

  it('禁用或只读时不响应悬停', async () => {
    for (const props of [{ disabled: true }, { readOnly: true }]) {
      const wrapper = mount(URate, { props: { defaultValue: 2, ...props } });
      const fills = wrapper.findAll<HTMLElement>('.u-rate__fill');
      await wrapper.findAll('.u-rate__star')[4].trigger('mouseenter');
      await wrapper.trigger('mouseleave');
      expect(fills[3].attributes('style')).toContain('width: 0%');
      expect(fills[1].attributes('style')).toContain('width: 100%');
    }
  });

  it('左方向键与下方向键降低分值并钳制到 0', async () => {
    const wrapper = mount(URate, { props: { defaultValue: 2 } });
    await wrapper.trigger('keydown', { key: 'ArrowLeft' });
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([1]);
    await wrapper.trigger('keydown', { key: 'ArrowDown' });
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([0]);
    await wrapper.trigger('keydown', { key: 'ArrowDown' });
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([0]);
    expect(wrapper.attributes('aria-valuenow')).toBe('0');
  });
});
