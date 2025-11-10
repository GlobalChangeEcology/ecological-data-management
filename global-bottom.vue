<!-- filepath: /Users/stevenhill/Projects/slidev_template/theme/components/Footer.vue -->
<template>
  <footer class="custom-footer" v-if="$slidev.nav.currentLayout !== 'cover'">
    <div class="footer-left">
      <span>{{ author }}</span> | <span>{{ currentDate }}</span>
    </div>
    <div class="footer-right">
      {{ $slidev.nav.currentPage }} / {{ $slidev.nav.total }}
    </div>
  </footer>
  <!-- Reserve space so content doesn't overlap the fixed footer -->
  <div class="footer-spacer" />
  
</template>

<script setup>
// Access the frontmatter globally
const author = $slidev.themeConfigs.author || 'Unknown Author'
const currentDate = new Date().toLocaleDateString()
</script>

<style scoped>
.custom-footer {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  font-size: 13px;
  z-index: 1000;
  color: var(--text-color, #1F2937);
  background: rgba(255, 255, 255, 0.6);
  border-top: 1px solid var(--border-color, #E5E7EB);
  backdrop-filter: saturate(140%) blur(8px);
}

.footer-left { margin-left: 8px; }
.footer-right { margin-right: 8px; font-variant-numeric: tabular-nums; }

.footer-spacer { height: 24px; }

@media (prefers-color-scheme: dark) {
  .custom-footer {
    background: rgba(17, 24, 39, 0.45);
    color: rgba(255,255,255,0.88);
    border-top-color: rgba(255, 255, 255, 0.12);
  }
}
</style>