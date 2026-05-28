<script setup lang="ts">
import { ref } from 'vue';

import CrossGroupTab from './components/CrossGroupTab.vue';
import SingleGroupTab from './components/SingleGroupTab.vue';

type TabKey = 'single' | 'cross';

const activeTab = ref<TabKey>('single');

const tabs: Array<{
  key: TabKey;
  label: string;
  caption: string;
}> = [
  {
    key: 'single',
    label: '单组内部去除',
    caption: '移除同组中的包含项与重复项。',
  },
  {
    key: 'cross',
    label: '按第一组排除第二组',
    caption: '用第一组作为过滤基准，清洗第二组。',
  },
];
</script>

<template>
  <div class="page-shell">
    <header class="hero">
      <div class="hero-copy">
        <p class="eyebrow">Data Simplification</p>
        <h1>分隔词组数据简化工具</h1>
        <p class="hero-text">
          一个适合静态部署的 Vue 页面，专门处理大批量文本词条清洗，支持双场景过滤、
          实时输出、详细日志和统计概览。
        </p>
      </div>

      <aside class="hero-card">
        <h2>当前能力</h2>
        <ul class="hero-points">
          <li>单组内部包含项去除</li>
          <li>跨组排除与重复清洗</li>
          <li>可追溯日志与数量统计</li>
          <li>适合长文本批处理的布局</li>
        </ul>
      </aside>
    </header>

    <nav class="tab-bar" aria-label="功能标签">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="tab-button"
        :class="{ active: activeTab === tab.key }"
        type="button"
        :aria-pressed="activeTab === tab.key"
        @click="activeTab = tab.key"
      >
        <span class="tab-label">{{ tab.label }}</span>
        <small class="tab-caption">{{ tab.caption }}</small>
      </button>
    </nav>

    <main class="panel-stage">
      <SingleGroupTab v-if="activeTab === 'single'" />
      <CrossGroupTab v-else />
    </main>
  </div>
</template>
