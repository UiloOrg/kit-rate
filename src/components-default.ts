import type { Props as URateProps, Emits as URateEmits } from './URate.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    URate?: UiloComponentDefault<URateProps, URateEmits, object>;
  }
}
