<script setup lang="ts">
import { computed } from 'vue';

import {
  delimiterOptions,
  type DelimiterPreset,
} from '../utils/delimiters';

interface Props {
  label: string;
  hint: string;
  preset: DelimiterPreset;
  customValue: string;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (event: 'update:preset', value: DelimiterPreset): void;
  (event: 'update:customValue', value: string): void;
}>();

const showCustomInput = computed(() => props.preset === 'custom');
</script>

<template>
  <section class="card delimiter-card">
    <div class="section-head">
      <div>
        <h3 class="section-title">{{ label }}</h3>
        <p class="section-copy">{{ hint }}</p>
      </div>
    </div>

    <div class="delimiter-grid">
      <label class="field-group">
        <span class="field-label">常用分隔符</span>
        <select
          :value="preset"
          class="control"
          @change="
            emit(
              'update:preset',
              ($event.target as HTMLSelectElement).value as DelimiterPreset,
            )
          "
        >
          <option
            v-for="option in delimiterOptions"
            :key="option.key"
            :value="option.key"
          >
            {{ option.label }} · {{ option.helper }}
          </option>
        </select>
      </label>

      <label class="field-group" :class="{ disabled: !showCustomInput }">
        <span class="field-label">自定义分隔符</span>
        <input
          :value="customValue"
          class="control"
          type="text"
          :disabled="!showCustomInput"
          placeholder="例如 \\n 或 ||"
          @input="
            emit(
              'update:customValue',
              ($event.target as HTMLInputElement).value,
            )
          "
        />
      </label>
    </div>

    <p class="field-note">
      仅在选择“自定义”时生效，支持输入 <code>\n</code>、<code>\t</code>、
      <code>\r</code>。
    </p>
  </section>
</template>
