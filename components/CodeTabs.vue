<template>
  <div class="code-tabs">
    <div class="tabbar">
      <button
        v-for="(tab, i) in tabs"
        :key="tab"
        :class="['tab', { active: i === active } ]"
        @click="active = i"
      >
        {{ tab }}
      </button>
      <div class="spacer" />
    </div>
    <div class="panel">
      <slot :name="`tab-${active}`" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps({
  tabs: { type: Array as () => string[], default: () => ['R', 'Python'] },
  initial: { type: Number, default: 0 },
})

const active = ref(props.initial)
</script>

<style scoped>
.code-tabs { border: 1px solid var(--border-color, #E5E7EB); border-radius: 12px; overflow: hidden; box-shadow: 0 8px 24px rgba(0,0,0,0.06); }
.tabbar { display: flex; align-items: center; gap: 4px; padding: 6px; background: rgba(0,0,0,0.04); }
.tab { appearance: none; background: transparent; border: 1px solid transparent; padding: 6px 10px; border-radius: 999px; font-size: 12px; color: var(--text-color, #374151); cursor: pointer; }
.tab:hover { background: rgba(0,0,0,0.06); }
.tab.active { background: var(--slidev-theme-accent, #6BA368); color: #fff; }
.spacer { flex: 1; }
.panel { padding: 10px 12px; background: transparent; height: 200px; overflow: auto; }
@media (prefers-color-scheme: dark) {
  .tabbar { background: rgba(255,255,255,0.06); }
}
</style>
