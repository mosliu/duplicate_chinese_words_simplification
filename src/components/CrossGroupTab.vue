<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

import DelimiterSelector from './DelimiterSelector.vue';
import FilterLogPanel from './FilterLogPanel.vue';
import ResultStats from './ResultStats.vue';
import {
  getDelimiterLabel,
  resolveDelimiter,
  type DelimiterPreset,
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

const delimiterPreset = ref<DelimiterPreset>('newline');
const customDelimiter = ref('\\n');
const sourceText = ref(EXAMPLE_SOURCE);
const targetText = ref(EXAMPLE_TARGET);
const errorMessage = ref('');
const result = ref<FilterResult<CrossGroupSummary> | null>(null);

const delimiterLabel = computed(() =>
  getDelimiterLabel(delimiterPreset.value, customDelimiter.value),
);

const outputText = computed(() => {
  if (!result.value) {
    return '';
  }

  const delimiter = resolveDelimiter(
    delimiterPreset.value,
    customDelimiter.value,
  );

  return formatTermsForOutput(result.value.outputTerms, delimiter);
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
    const delimiter = resolveDelimiter(
      delimiterPreset.value,
      customDelimiter.value,
    );
    const sourceTerms = splitTerms(sourceText.value, delimiter);
    const targetTerms = splitTerms(targetText.value, delimiter);

    result.value = filterTermsContainedBySource(sourceTerms, targetTerms);
    errorMessage.value = '';
  } catch (error) {
    result.value = null;
    errorMessage.value =
      error instanceof Error ? error.message : '处理失败，请检查输入内容。';
  }
}

function loadExample(): void {
  delimiterPreset.value = 'newline';
  customDelimiter.value = '\\n';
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
    <div class="workspace-grid">
      <section class="card editor-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">按第一组排除第二组</h2>
            <p class="section-copy">
              使用第一组词条作为参考，从第二组中移除所有包含这些词的元素。
            </p>
          </div>
        </div>

        <DelimiterSelector
          label="分隔规则"
          hint="两组输入默认共用同一个分隔符，适合批量复制和复用已有词表。"
          :preset="delimiterPreset"
          :custom-value="customDelimiter"
          @update:preset="delimiterPreset = $event"
          @update:custom-value="customDelimiter = $event"
        />

        <div class="dual-textarea-grid">
          <label class="textarea-group">
            <span class="field-label">第一组：参考词</span>
            <textarea
              v-model="sourceText"
              class="workspace-textarea workspace-textarea--compact"
              placeholder="这些词将作为排除依据。"
              spellcheck="false"
            />
          </label>

          <label class="textarea-group">
            <span class="field-label">第二组：待清洗词</span>
            <textarea
              v-model="targetText"
              class="workspace-textarea workspace-textarea--compact"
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
        </div>
      </section>

      <div class="result-column">
        <ResultStats title="结果统计" :items="statItems" />

        <section class="card output-card">
          <div class="section-head">
            <div>
              <h3 class="section-title">输出结果</h3>
              <p class="section-copy">
                当前输出分隔符：{{ delimiterLabel }}。这里仅保留第二组中未命中第一组的词。
              </p>
            </div>
            <span class="pill">{{ result?.outputTerms.length ?? 0 }} 条</span>
          </div>

          <textarea
            :value="outputText"
            class="workspace-textarea result-textarea"
            readonly
            placeholder="执行后，这里会显示保留下来的第二组词条。"
            spellcheck="false"
          />
        </section>
      </div>
    </div>

    <FilterLogPanel
      :logs="result?.logs ?? []"
      empty-text="当前第二组中没有重复项，也没有词条命中第一组。"
    />
  </section>
</template>
