<template>
  <div class="slidev-layout default w-full h-full flex flex-col">
    <div class="header">
      <slot />
    </div>

    <div class="grid-area flex-1 min-h-0" :style="gridStyle">
      <div v-for="name in areaNames" :key="name" :style="{ gridArea: name }" class="grid-item">
        <slot :name="name" />
      </div>
    </div>

    <ProgressBar />
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  // Example: ['"a b"', '"c c"'] produces two columns on first row and one row below spanning both
  areas: { type: Array, default: () => ['"a b"', '"c c"'] },
  columns: { type: String, default: '1fr 1fr' },
  rows: { type: String, default: 'auto 1fr' },
  gap: { type: String, default: '1rem' },
  // Provide which slot names we expect; default a..f
  areaNames: { type: Array, default: () => ['a', 'b', 'c', 'd', 'e', 'f'] },
})

const gridTemplateAreas = computed(() => props.areas.join(' '))
const gridStyle = computed(() => ({
  display: 'grid',
  width: '100%',
  height: '100%',
  gridTemplateAreas: gridTemplateAreas.value,
  gridTemplateColumns: props.columns,
  gridTemplateRows: props.rows,
  gap: props.gap,
}))
</script>

<style scoped>
.header { margin-bottom: 0.5rem; }
.grid-area { 
  padding: 0.25rem; 
  overflow: hidden;
}
.grid-item { 
  padding: 0.25rem;
  min-width: 0; /* Prevent grid blowout */
  overflow-wrap: break-word;
}
</style>
