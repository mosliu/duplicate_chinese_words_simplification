<script setup lang="ts">
interface StatItem {
  label: string;
  value: number | string;
}

defineProps<{
  title: string;
  items: StatItem[];
}>();
</script>

<template>
  <section class="card">
    <div class="section-head">
      <div>
        <h3 class="section-title">{{ title }}</h3>
        <p class="section-copy">帮助快速判断本次处理规模、去重数量和输出余量。</p>
      </div>
    </div>

    <div class="stats-grid">
      <article v-for="item in items" :key="item.label" class="stat-item">
        <span class="stat-label">{{ item.label }}</span>
        <strong class="stat-value">{{ item.value }}</strong>
      </article>
    </div>
  </section>
</template>
