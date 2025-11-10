<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  maxWidth: { type: String, default: '900px' },
  align: { type: String, default: 'left' }, // 'left' | 'center'
})

const contentStyle = computed(() => ({
  maxWidth: props.maxWidth,
  margin: props.align === 'center' ? '0 auto' : '0',
}))
</script>

<template>
  <div class="slidev-layout default">
    <div class="content" :style="contentStyle">
      <slot />
    </div>
    <ProgressBar />
  </div>
  
</template>

<style scoped>
.content { padding-right: 0.5rem; }
</style>
