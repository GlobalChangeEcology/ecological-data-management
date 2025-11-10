<template>
  <header class="custom-header">
    <div class="left">
      <img v-if="logo" :src="logo" alt="Logo" class="logo" />
    </div>
    <div class="right">
      <img
        v-if="secondaryLogo"
        :src="secondaryLogo"
        alt="Global Change Ecology logo"
        class="logo-right"
      />
    </div>
  </header>
  
</template>

<script setup>
import { onMounted } from 'vue'
// Access the theme configuration using $slidev.themeConfigs
const logo = $slidev.themeConfigs.logo || ''
const secondaryLogo = $slidev.themeConfigs.secondaryLogo || ''
const showWatermark = $slidev.themeConfigs.showWatermark === true

onMounted(() => {
  const root = document.documentElement
  if (showWatermark) root.classList.add('has-watermark')
  else root.classList.remove('has-watermark')
})
</script>

<style scoped>
.custom-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 20px;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.6);
  border-bottom: 1px solid var(--border-color, #E5E7EB);
  backdrop-filter: saturate(140%) blur(8px);
}

.logo {
  height: 36px;
}

.right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-right {
  height: 44px;
  max-width: 160px;
  object-fit: contain;
}

@media (prefers-color-scheme: dark) {
  .custom-header {
    background: rgba(17, 24, 39, 0.45);
    border-bottom-color: rgba(255, 255, 255, 0.12);
  }
}
</style>

<style>
/* Add global spacing below the header */
.slidev-layout { padding-top: 60px; }
</style>