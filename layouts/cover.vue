<template>
  <div
    class="slidev-layout cover"
    :style="{
      '--cover-background': coverBackground ? `url(${coverBackground})` : 'none',
      '--cover-overlay-color': overlayColor,
      '--cover-overlay-opacity': overlayOpacity,
    }"
  >
    <div v-if="hasBg && overlayOpacity > 0" class="cover-overlay" />
    <div class="my-auto w-full content">
      <slot />
      <div v-if="showDate" class="date">{{ todayFormatted }}</div>
      <div v-if="showMeta && (author || avatar)" class="meta">
        <img v-if="avatar" :src="avatar" alt="avatar" class="avatar" />
        <div class="author">{{ author }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
const coverBackground = $slidev.configs.coverBackground || ''
const author = $slidev.themeConfigs.author || ''
const avatar = $slidev.themeConfigs.avatar || ''
// Show cover meta (author/avatar) by default; can be disabled via frontmatter
const showMeta = ($frontmatter?.showCoverMeta) ?? true

// allow optional overrides via per-slide frontmatter
const overlayColor = ($frontmatter?.overlayColor) || '#000000'
const overlayOpacity = ($frontmatter?.overlayOpacity) ?? 0.00
const hasBg = !!coverBackground

// Cover date controls
const showDate = ($frontmatter?.showCoverDate) ?? true
const dateLocale = $frontmatter?.coverDateLocale || 'en-US'
const todayFormatted = computed(() =>
  new Date().toLocaleDateString(dateLocale, { year: 'numeric', month: 'long', day: 'numeric' })
)
</script>

<style scoped>
.cover { position: relative; }
.cover-overlay {
  position: absolute;
  inset: 0;
  background: color-mix(in oklab, var(--cover-overlay-color), transparent calc(100% - var(--cover-overlay-opacity) * 100%));
}
.content { position: relative; z-index: 1; }
.date { margin-top: 0.5rem; font-size: 0.95rem; opacity: 0.85; }
.meta { display: flex; align-items: center; gap: 10px; margin-top: 1rem; opacity: 0.9; }
.avatar { width: 40px; height: 40px; border-radius: 50%; object-fit: cover; box-shadow: 0 2px 8px rgba(0,0,0,0.25); }
@supports not (color-mix(in oklab, black, white)) {
  .cover-overlay { background: rgba(0,0,0,0.10); }
}
</style>