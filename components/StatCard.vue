<template>
  <div class="stat-card" :style="styleVars">
    <div class="icon-wrap" v-if="icon">
      <Icon :icon="icon" />
    </div>
    <div class="content">
      <div class="value">{{ value }}</div>
      <div class="label">{{ label }}</div>
      <div class="meta" v-if="$slots.default">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'

const props = defineProps({
  value: { type: [String, Number], required: true },
  label: { type: String, required: true },
  icon: { type: String, default: '' },
  accent: { type: String, default: 'var(--slidev-theme-accent, #6BA368)' },
})

const styleVars = {
  '--accent': (props as any).accent,
}
</script>

<style scoped>
.stat-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border-radius: 12px;
  border: 1px solid var(--border-color, #E5E7EB);
  background: linear-gradient(180deg, rgba(255,255,255,0.8), rgba(255,255,255,0.6));
  box-shadow: 0 12px 32px rgba(0,0,0,0.06);
}
.icon-wrap { color: var(--accent); font-size: 28px; }
.content { display: grid; gap: 2px; }
.value { font-size: 28px; font-weight: 800; letter-spacing: -0.02em; }
.label { font-size: 13px; color: var(--muted-color, #6b7280); text-transform: uppercase; letter-spacing: 0.08em; }
.meta { font-size: 12px; color: var(--text-color, #374151); opacity: 0.9; }

@media (prefers-color-scheme: dark) {
  .stat-card { background: linear-gradient(180deg, rgba(31,41,55,0.7), rgba(31,41,55,0.5)); border-color: rgba(255,255,255,0.12); }
}
</style>
