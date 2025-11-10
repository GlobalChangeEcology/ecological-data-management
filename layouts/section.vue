<template>
  <div
    class="slidev-layout section  w-full h-full grid"
    :style="{
      '--section-background': sectionBackground ? `url(${sectionBackground})` : 'none',
      '--badge-color': badgeColor,
      '--slidev-theme-accent': badgeColor,
    }"
  >
    <div v-if="fairLetter" class="tint" :style="{ backgroundColor: tintColor }"></div>
    <div class="badge" v-if="fairLetter">
      <span class="dot" :style="{ backgroundColor: badgeColor }" />
      <div class="badge-text">
        <span class="label">{{ fairLetter }} — {{ fairLabel }} <span class="sep">·</span> <span class="legend">{{ fairIndex }}/4</span></span>
        <div class="progress" aria-hidden="true">
          <div class="bar" :style="{ width: progressWidth }" />
        </div>
      </div>
    </div>
    <div class="my-auto w-full">
      <slot />
      <p v-if="subtitle" class="subtitle">{{ subtitle }}</p>
    </div>
    <ProgressBar />
  </div>
  
</template>


<script setup>
const sectionBackground =  $slidev.configs.sectionBackground || '' // Default to empty if not provided

// FAIR badge and optional subtitle from frontmatter
const fair = $frontmatter?.fair // expected 'F' | 'A' | 'I' | 'R'
const fairMap = {
  F: { color: '#2563EB', label: 'Findable' },
  A: { color: '#F59E0B', label: 'Accessible' },
  I: { color: '#10B981', label: 'Interoperable' },
  R: { color: '#EF4444', label: 'Reusable' },
}
const fairLetter = fair && fairMap[fair] ? fair : null
const fairLabel = fairLetter ? fairMap[fairLetter].label : ''
const fairIndexMap = { F: 1, A: 2, I: 3, R: 4 }
const fairIndex = fairLetter ? fairIndexMap[fairLetter] : 0
const badgeColor = fairLetter ? fairMap[fairLetter].color : '#6B7280'
const subtitle = $frontmatter?.subtitle || ''
const progressWidth = fairIndex ? `${(fairIndex / 4) * 100}%` : '0%'

function hexToRgba(hex, alpha = 0.06) {
  const c = hex.replace('#','')
  const bigint = parseInt(c, 16)
  const r = (bigint >> 16) & 255
  const g = (bigint >> 8) & 255
  const b = bigint & 255
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}
const tintColor = fairLetter ? hexToRgba(badgeColor, 0.06) : 'transparent'
</script>

<style scoped>
.section {
  /* Layer a subtle radial gradient behind any provided section background image */
  background-image: radial-gradient(circle at top left, #ffffff, #f3f4f6), var(--section-background); /* Use the CSS variable */
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  position: relative;
}

.tint { position: absolute; inset: 0; border-radius: 12px; }

.badge {
  position: absolute;
  top: calc(var(--header-height, 60px) + 12px);
  right: 18px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255,255,255,0.75);
  border: 1px solid rgba(0,0,0,0.08);
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 0.9rem;
  backdrop-filter: blur(6px) saturate(140%);
  z-index: 1001; /* Above global header (1000) so it is never hidden */
}
.dot { width: 10px; height: 10px; border-radius: 50%; }
.badge-text { display: flex; flex-direction: column; gap: 4px; }
.label { color: #111827; font-weight: 600; letter-spacing: 0.02em; }
.sep { opacity: 0.5; margin: 0 4px; }
.legend { font-weight: 700; color: #111827; }

.progress { position: relative; width: 100%; height: 4px; background: rgba(17,24,39,0.12); border-radius: 999px; overflow: hidden; }
.bar { height: 100%; background: var(--badge-color); border-radius: 999px; transition: width 300ms ease; }

.subtitle {
  margin-top: 0.5rem;
  color: #4B5563;
  font-size: 1.1rem;
}
</style>