<script setup lang="ts">
import type { FilterLogEntry } from '../utils/textFilters';

withDefaults(
  defineProps<{
    logs: FilterLogEntry[];
    emptyText?: string;
  }>(),
  {
    emptyText: '当前没有被过滤的词条。',
  },
);
</script>

<template>
  <section class="card log-card">
    <div class="section-head">
      <div>
        <h3 class="section-title">过滤日志</h3>
        <p class="section-copy">
          逐条记录被移除的词，以及命中的依据，方便核对过滤规则。
        </p>
      </div>
      <span class="pill">{{ logs.length }} 条</span>
    </div>

    <div v-if="logs.length === 0" class="empty-state">
      {{ emptyText }}
    </div>

    <ul v-else class="log-list">
      <li
        v-for="(log, index) in logs"
        :key="`${log.removedTerm}-${index}`"
        class="log-item"
        :title="log.description"
      >
        <span class="reason-badge" :class="log.reason">
          {{ log.reason === 'duplicate' ? '重复' : '包含' }}
        </span>
        <strong class="log-term">{{ log.removedTerm }}</strong>
        <span class="log-arrow">→</span>
        <span class="log-match">命中词：{{ log.matchedTerm }}</span>
        <span class="log-description log-description--inline">
          {{ log.description }}
        </span>
      </li>
    </ul>
  </section>
</template>
