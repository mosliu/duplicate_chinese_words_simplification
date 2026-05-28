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

const delimiterPreset = ref<DelimiterPreset>('newline');
const customDelimiter = ref('\\n');
const inputText = ref(EXAMPLE_INPUT);
const errorMessage = ref('');
const result = ref<FilterResult<SingleGroupSummary> | null>(null);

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
    const delimiter = resolveDelimiter(
      delimiterPreset.value,
      customDelimiter.value,
    );
    const terms = splitTerms(inputText.value, delimiter);

    result.value = filterContainedTerms(terms);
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

        <DelimiterSelector
          label="分隔规则"
          hint="拆分和拼接都使用同一个分隔符，便于结果直接复制回原流程。"
          :preset="delimiterPreset"
          :custom-value="customDelimiter"
          @update:preset="delimiterPreset = $event"
          @update:custom-value="customDelimiter = $event"
        />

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
        </div>
      </section>

      <div class="result-column">
        <ResultStats title="结果统计" :items="statItems" />

        <section class="card output-card">
          <div class="section-head">
            <div>
              <h3 class="section-title">输出结果</h3>
              <p class="section-copy">
                当前输出分隔符：{{ delimiterLabel }}。可直接复制到下游流程继续使用。
              </p>
            </div>
            <span class="pill">{{ result?.outputTerms.length ?? 0 }} 条</span>
          </div>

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
