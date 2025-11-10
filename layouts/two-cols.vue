<!-- filepath: /Users/stevenhill/Projects/slidev_template/layouts/two-cols.vue -->
<template>
  <div class="slidev-layout default w-full h-full flex flex-col">
    <!-- Full-width header: renders default slot (e.g., title, subtitles) -->
    <div class="header">
      <slot />
    </div>

    <!-- Two columns content area -->
    <div class="columns grid gap-4 w-full flex-1 min-h-0" :style="gridTemplate">
      <!-- Left Column -->
      <div class="left">
        <slot name="left" />
      </div>
      <!-- Right Column -->
      <div class="right">
        <slot name="right" />
      </div>
    </div>
    <ProgressBar />
  </div>
</template>
  
<script setup>
import { computed } from 'vue'

const props = defineProps({
  ratio: { 
    type: String, 
    default: '1:1',
    validator: (value) => /^\d+:\d+$/.test(value)
  }
})

const gridTemplate = computed(() => {
  const [left, right] = props.ratio.split(':').map(Number)
  const total = left + right
  const leftFr = left / total
  const rightFr = right / total
  return {
    gridTemplateColumns: `${leftFr}fr ${rightFr}fr`
  }
})
</script>
  
<style scoped>
.header {
  margin-bottom: 0.5rem;
}

.columns {
  /* ensure the columns area can grow and scroll if needed */
  overflow: visible;
}

.left,
.right {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
}

.right {
  position: relative; /* allow absolute-positioned notes inside */
}
</style>