<script setup lang="ts">
const props = defineProps({
  maxWidth: { type: String, default: '900px' },
})
</script>

<template>
  <div class="slidev-layout center">
    <div class="content" :style="{ maxWidth: props.maxWidth }">
      <slot />
    </div>
    <ProgressBar />
  </div>
</template>

<style scoped>
.center {
  display: grid;
  place-items: center;
  text-align: center;
}
.content { margin: 0 auto; }
</style>
