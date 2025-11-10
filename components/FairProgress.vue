<template>
  <div class="fair-progress" :style="styleVars">
    <span v-for="(item, idx) in items" :key="item.letter" class="pill" :class="{ active: item.letter === currentUpper }">
      <span class="letter">{{ item.letter }}</span>
      <span class="label">{{ item.label }}</span>
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  current: { type: String, required: true },
  accent: { type: String, default: 'var(--slidev-theme-accent, #6BA368)' },
  muted: { type: String, default: 'var(--muted-color, #7b818b)' },
})

const currentUpper = computed(() => props.current?.toUpperCase?.() || '')

const items = [
  { letter: 'F', label: 'Findable' },
  { letter: 'A', label: 'Accessible' },
  { letter: 'I', label: 'Interoperable' },
  { letter: 'R', label: 'Reusable' },
]

const styleVars = computed(() => ({
  '--accent-color': props.accent,
  '--muted-color': props.muted,
}))
</script>

<style scoped>
.fair-progress {
  position: fixed;
  top: 56px; /* below header */
  right: 16px;
  display: flex;
  gap: 8px;
  z-index: 1001;
}
.pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.06);
  color: var(--muted-color);
  font-size: 12px;
  backdrop-filter: saturate(120%) blur(2px);
}
.pill .letter {
  font-weight: 700;
}
.pill.active {
  background: var(--accent-color);
  color: #fff;
}
@media (max-width: 800px) {
  .fair-progress {
    top: 52px;
    right: 8px;
    gap: 6px;
  }
  .pill { padding: 3px 6px; font-size: 11px; }
}
</style>
