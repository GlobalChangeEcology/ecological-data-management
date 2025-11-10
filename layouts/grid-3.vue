<script setup lang="ts">
const props = defineProps({
  gap: { type: String, default: '1rem' },
  maxWidth: { type: String, default: '1200px' },
})
</script>

<template>
  <div class="slidev-layout grid3">
    <div class="wrap" :style="{ gap: props.gap, maxWidth: props.maxWidth }">
      <div class="col"><slot name="one" /></div>
      <div class="col"><slot name="two" /></div>
      <div class="col"><slot name="three" /></div>
    </div>
    <ProgressBar />
  </div>
</template>

<style scoped>
.grid3 { display: grid; place-items: center; }
.wrap {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}
.col { padding: 0.5rem; }
@media (max-width: 1000px) {
  .wrap { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 700px) {
  .wrap { grid-template-columns: 1fr; }
}
</style>
