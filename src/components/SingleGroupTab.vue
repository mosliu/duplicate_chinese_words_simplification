<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

import FilterLogPanel from './FilterLogPanel.vue';
import ResultStats from './ResultStats.vue';
import {
  DEFAULT_DELIMITER_HINT,
  DEFAULT_OUTPUT_DELIMITER,
  OUTPUT_DELIMITER_OPTIONS,
} from '../utils/delimiters';
import { normalizeInputText } from '../utils/chineseConversion';
import {
  filterContainedTerms,
  formatTermsForOutput,
  splitTerms,
  type FilterResult,
  type SingleGroupSummary,
} from '../utils/textFilters';

const EXAMPLE_INPUT = [
  '苹果',
  '苹果手机',
  '苹果手机壳',
  '蓝牙耳机',
  '蓝牙',
  '苹果',
].join('\n');

const inputText = ref(EXAMPLE_INPUT);
const errorMessage = ref('');
const outputDelimiter = ref(DEFAULT_OUTPUT_DELIMITER);
const shouldConvertTraditional = ref(false);
const result = ref<FilterResult<SingleGroupSummary> | null>(null);

const outputText = computed(() => {
  if (!result.value) {
    return '';
  }

  return formatTermsForOutput(result.value.outputTerms, outputDelimiter.value);
});

const statItems = computed(() => {
  const summary = result.value?.summary;

  return [
    { label: '输入词数', value: summary?.inputCount ?? 0 },
    { label: '唯一词数', value: summary?.uniqueCount ?? 0 },
    { label: '保留词数', value: summary?.keptCount ?? 0 },
    { label: '移除总数', value: summary?.removedCount ?? 0 },
    { label: '重复移除', value: summary?.duplicateCount ?? 0 },
    { label: '包含移除', value: summary?.containedCount ?? 0 },
  ];
});

function runFilter(): void {
  try {
    const normalizedInputText = normalizeInputText(
      inputText.value,
      shouldConvertTraditional.value,
    );
    const terms = splitTerms(normalizedInputText);

    result.value = filterContainedTerms(terms);
    errorMessage.value = '';
  } catch (error) {
    result.value = null;
    errorMessage.value =
      error instanceof Error ? error.message : '处理失败，请检查输入内容。';
  }
}

function loadExample(): void {
  inputText.value = EXAMPLE_INPUT;
  runFilter();
}

function clearAll(): void {
  inputText.value = '';
  runFilter();
}

onMounted(runFilter);
</script>

<template>
  <section class="tab-panel">
    <div class="workspace-grid">
      <section class="card editor-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">单组内部去除</h2>
            <p class="section-copy">
              在同一组词条里，自动移除包含其他词的长词，以及重复出现的词。
            </p>
          </div>
        </div>

        <p class="rule-banner">
          默认按 <code>{{ DEFAULT_DELIMITER_HINT }}</code>
          拆分输入；输出分隔符可切换，默认使用 <code>|</code>。
        </p>

        <label class="textarea-group">
          <span class="field-label">待处理词组</span>
          <textarea
            v-model="inputText"
            class="workspace-textarea"
            placeholder="请输入一组词条。建议一行一个词，便于核对。"
            spellcheck="false"
          />
        </label>

        <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>

        <div class="action-row">
          <button class="primary-button" type="button" @click="runFilter">
            执行内部去除
          </button>
          <button class="secondary-button" type="button" @click="loadExample">
            载入示例
          </button>
          <button class="ghost-button" type="button" @click="clearAll">
            清空输入
          </button>
          <label class="checkbox-toggle">
            <input
              v-model="shouldConvertTraditional"
              class="checkbox-input"
              type="checkbox"
            />
            <span>是否繁转简</span>
          </label>
        </div>
      </section>

      <div class="result-column">
        <ResultStats title="结果统计" :items="statItems" />

        <section class="card output-card">
          <div class="section-head">
            <div>
              <h3 class="section-title">输出结果</h3>
              <p class="section-copy">
                可按下拉框切换输出分隔符，便于适配不同下游格式。
              </p>
            </div>
            <span class="pill">{{ result?.outputTerms.length ?? 0 }} 条</span>
          </div>

          <label class="output-control">
            <span class="field-label">输出分隔符</span>
            <select v-model="outputDelimiter" class="select-control">
              <option
                v-for="option in OUTPUT_DELIMITER_OPTIONS"
                :key="option.label"
                :value="option.value"
              >
                {{ option.label }}
              </option>
            </select>
          </label>

          <textarea
            :value="outputText"
            class="workspace-textarea result-textarea"
            readonly
            placeholder="执行后，这里会显示保留下来的词条。"
            spellcheck="false"
          />
        </section>
      </div>
    </div>

    <FilterLogPanel
      :logs="result?.logs ?? []"
      empty-text="当前输入中没有出现重复项，也没有词条包含其他词。"
    />
  </section>
</template>
