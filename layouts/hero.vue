<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  image: { type: String, required: true },
  overlayColor: { type: String, default: '#000' },
  overlayOpacity: { type: Number, default: 0.35 },
  align: { type: String, default: 'left' }, // 'left' | 'center' | 'right'
  vertical: { type: String, default: 'center' }, // 'top' | 'center' | 'bottom'
  maxWidth: { type: String, default: '1000px' },
})

const contentStyle = computed(() => ({
  maxWidth: props.maxWidth,
  margin: props.align === 'center' ? '0 auto' : props.align === 'right' ? '0 0 0 auto' : '0',
}))

const containerStyle = computed(() => ({
  '--hero-image': `url(${props.image})`,
  '--overlay-color': props.overlayColor,
  '--overlay-opacity': props.overlayOpacity,
  'align-items': props.vertical === 'top' ? 'flex-start' : props.vertical === 'bottom' ? 'flex-end' : 'center',
}))
</script>

<template>
  <div class="slidev-layout hero" :style="containerStyle">
    <div class="overlay" />
    <div class="content" :style="contentStyle">
      <slot />
    </div>
    <ProgressBar />
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  justify-content: center;
  padding: 2rem;
  background-image: var(--hero-image);
  background-size: cover;
  background-position: center;
}
.overlay {
  position: absolute;
  inset: 0;
  background: color-mix(in oklab, var(--overlay-color), transparent calc(100% - var(--overlay-opacity) * 100%));
}
.content { position: relative; z-index: 1; color: white; text-shadow: 0 2px 8px rgba(0,0,0,0.5); }
@supports not (color-mix(in oklab, black, white)) {
  .overlay { background: rgba(0,0,0,0.35); }
}
</style>
