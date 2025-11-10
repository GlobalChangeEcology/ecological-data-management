<script setup lang="ts">
const props = defineProps({
  author: { type: String, default: '' },
  maxWidth: { type: String, default: '1000px' },
})
</script>

<template>
  <div class="slidev-layout quote">
    <figure class="quote-box" :style="{ maxWidth: props.maxWidth }">
      <blockquote>
        <slot />
      </blockquote>
      <figcaption v-if="props.author">— {{ props.author }}</figcaption>
    </figure>
    <ProgressBar />
  </div>
  
</template>

<style scoped>
.quote {
  display: grid;
  place-items: center;
}
.quote-box {
  margin: 0 auto;
}
blockquote {
  font-size: clamp(1.6rem, 2.6vw, 2.4rem);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.01em;
  background: linear-gradient(180deg, rgba(0,0,0,0.02), rgba(0,0,0,0));
  border-left: 4px solid var(--slidev-theme-accent, #6BA368);
  padding: 0.75rem 1rem;
  border-radius: 6px;
}
figcaption {
  margin-top: 0.5rem;
  text-align: right;
  font-size: 0.95rem;
  color: var(--muted-color, #6b7280);
}
</style>
