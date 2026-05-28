<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

import FilterLogPanel from './FilterLogPanel.vue';
import ResultStats from './ResultStats.vue';
import { normalizeInputText } from '../utils/chineseConversion';
import {
  DEFAULT_DELIMITER_HINT,
  DEFAULT_OUTPUT_DELIMITER,
  OUTPUT_DELIMITER_OPTIONS,
} from '../utils/delimiters';
import {
  filterTermsContainedBySource,
  formatTermsForOutput,
  splitTerms,
  type CrossGroupSummary,
  type FilterResult,
} from '../utils/textFilters';

const EXAMPLE_SOURCE = ['苹果', '蓝牙'].join('\n');
const EXAMPLE_TARGET = [
  '苹果手机',
  '苹果数据线',
  '蓝牙耳机',
  '充电器',
  '蓝牙耳机',
].join('\n');

const sourceText = ref(EXAMPLE_SOURCE);
const targetText = ref(EXAMPLE_TARGET);
const errorMessage = ref('');
const outputDelimiter = ref(DEFAULT_OUTPUT_DELIMITER);
const shouldConvertTraditional = ref(false);
const result = ref<FilterResult<CrossGroupSummary> | null>(null);

const outputText = computed(() => {
  if (!result.value) {
    return '';
  }

  return formatTermsForOutput(result.value.outputTerms, outputDelimiter.value);
});

const statItems = computed(() => {
  const summary = result.value?.summary;

  return [
    { label: '第一组词数', value: summary?.sourceCount ?? 0 },
    { label: '第一组唯一词数', value: summary?.sourceUniqueCount ?? 0 },
    { label: '第二组词数', value: summary?.targetCount ?? 0 },
    { label: '第二组唯一词数', value: summary?.targetUniqueCount ?? 0 },
    { label: '保留词数', value: summary?.keptCount ?? 0 },
    { label: '移除总数', value: summary?.removedCount ?? 0 },
  ];
});

function runFilter(): void {
  try {
    const normalizedSourceText = normalizeInputText(
      sourceText.value,
      shouldConvertTraditional.value,
    );
    const normalizedTargetText = normalizeInputText(
      targetText.value,
      shouldConvertTraditional.value,
    );
    const sourceTerms = splitTerms(normalizedSourceText);
    const targetTerms = splitTerms(normalizedTargetText);

    result.value = filterTermsContainedBySource(sourceTerms, targetTerms);
    errorMessage.value = '';
  } catch (error) {
    result.value = null;
    errorMessage.value =
      error instanceof Error ? error.message : '处理失败，请检查输入内容。';
  }
}

function loadExample(): void {
  sourceText.value = EXAMPLE_SOURCE;
  targetText.value = EXAMPLE_TARGET;
  runFilter();
}

function clearAll(): void {
  sourceText.value = '';
  targetText.value = '';
  runFilter();
}

onMounted(runFilter);
</script>

<template>
  <section class="tab-panel">
    <section class="card editor-card">
      <div class="section-head">
        <div>
          <h2 class="section-title">按第一组排除第二组</h2>
          <p class="section-copy">
            使用第一组词条作为参考，从第二组中移除所有包含这些词的元素。
          </p>
        </div>
      </div>

      <p class="rule-banner">
        默认按 <code>{{ DEFAULT_DELIMITER_HINT }}</code>
        拆分两组输入；输出分隔符可切换，默认使用 <code>|</code>。
      </p>

      <div class="dual-textarea-grid cross-input-grid">
        <label class="textarea-group">
          <span class="field-label">第一组：参考词</span>
          <textarea
            v-model="sourceText"
            class="workspace-textarea workspace-textarea--cross"
            placeholder="这些词将作为排除依据。"
            spellcheck="false"
          />
        </label>

        <label class="textarea-group">
          <span class="field-label">第二组：待清洗词</span>
          <textarea
            v-model="targetText"
            class="workspace-textarea workspace-textarea--cross"
            placeholder="这些词会按照第一组规则进行清洗。"
            spellcheck="false"
          />
        </label>
      </div>

      <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>

      <div class="action-row">
        <button class="primary-button" type="button" @click="runFilter">
          执行跨组去除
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

    <div class="cross-result-grid">
      <ResultStats title="结果统计" :items="statItems" />

      <section class="card output-card output-card--wide">
        <div class="section-head">
          <div>
            <h3 class="section-title">输出结果</h3>
            <p class="section-copy">
              这里仅保留第二组中未命中第一组的词，并支持切换输出分隔符。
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
          class="workspace-textarea result-textarea result-textarea--wide"
          readonly
          placeholder="执行后，这里会显示保留下来的第二组词条。"
          spellcheck="false"
        />
      </section>
    </div>

    <FilterLogPanel
      :logs="result?.logs ?? []"
      empty-text="当前第二组中没有重复项，也没有词条命中第一组。"
    />
  </section>
</template>
