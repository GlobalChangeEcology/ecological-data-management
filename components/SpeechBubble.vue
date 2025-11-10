<template>
  <div class="speech-bubble-wrapper" :class="directionClass">
    <div class="speech-bubble" :class="colorClass" :style="bubbleStyle">
      <div v-if="title" class="speech-bubble-title">{{ title }}</div>
      <div class="speech-bubble-content">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    title?: string
    color?:
      | 'mint'
      | 'sky'
      | 'sunrise'
      | 'sunset'
      | 'orchid'
      | 'slate'
      | 'sand'
      | 'forest'
    direction?: 'left' | 'right' | 'up' | 'down'
    maxWidth?: string
  }>(),
  {
    color: 'mint',
    direction: 'left',
    maxWidth: '360px',
  },
)

const colorClass = computed(() => `speech-${props.color}`)
const directionClass = computed(() => `speech-${props.direction}`)

const bubbleStyle = computed(() => ({
  maxWidth: props.maxWidth,
}))
</script>

<style scoped>
.speech-bubble-wrapper {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0.3rem 0;
}

.speech-bubble {
  position: relative;
  padding: 1.05rem 1.35rem;
  border-radius: 28px;
  background: var(--bubble-bg, #ffffff);
  color: var(--bubble-text, #0f172a);
  border: 3px solid var(--bubble-border, rgba(15, 23, 42, 0.15));
  box-shadow: 0 18px 36px rgba(15, 23, 42, 0.18);
  font-family: 'Inter', sans-serif;
  font-size: 0.98rem;
  line-height: 1.55;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
  z-index: 1;
}

.speech-bubble::before,
.speech-bubble::after {
  content: '';
  position: absolute;
  pointer-events: none;
  z-index: 0;
}

.speech-bubble::before {
  background: var(--bubble-border, rgba(15, 23, 42, 0.2));
}

.speech-bubble::after {
  background: var(--bubble-bg, #ffffff);
}

.speech-bubble-title {
  font-weight: 700;
  margin-bottom: 0.4rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-size: 0.72rem;
  opacity: 0.75;
}

.speech-bubble-content {
  display: block;
}

.speech-bubble-wrapper:hover .speech-bubble {
  transform: translateY(-2px);
  box-shadow: 0 20px 38px rgba(15, 23, 42, 0.22);
}

.speech-left .speech-bubble {
  margin-left: 0;
  border-left-color: transparent;
}

.speech-left .speech-bubble::before {
  width: 34px;
  height: 30px;
  left: -31px;
  top: 50%;
  transform: translateY(-50%);
  clip-path: polygon(100% 10%, 0 50%, 100% 90%);
}

.speech-right {
  align-items: flex-end;
}

.speech-right .speech-bubble {
  margin-right: 0;
  border-right-color: transparent;
}

.speech-right .speech-bubble::before {
  width: 34px;
  height: 30px;
  right: -31px;
  top: 50%;
  transform: translateY(-50%);
  clip-path: polygon(0 10%, 100% 50%, 0 90%);
}

.speech-up {
  flex-direction: column-reverse;
  align-items: center;
}

.speech-up .speech-bubble {
  margin-bottom: 0.6rem;
  border-top-color: transparent;
}

.speech-up .speech-bubble::before {
  width: 30px;
  height: 34px;
  top: -29px;
  left: 50%;
  transform: translateX(-50%);
  clip-path: polygon(50% 0, 88% 100%, 12% 100%);
}

.speech-down {
  align-items: center;
}

.speech-down .speech-bubble {
  margin-top: 0.6rem;
  border-bottom-color: transparent;
}

.speech-down .speech-bubble::before {
  width: 30px;
  height: 34px;
  bottom: -29px;
  left: 50%;
  transform: translateX(-50%);
  clip-path: polygon(12% 0, 88% 0, 50% 100%);
}

.speech-left .speech-bubble::after {
  width: 30px;
  height: 28px;
  left: -27px;
  top: 50%;
  transform: translateY(-50%);
  clip-path: polygon(100% 12%, 8% 50%, 100% 88%);
}

.speech-right .speech-bubble::after {
  width: 30px;
  height: 28px;
  right: -27px;
  top: 50%;
  transform: translateY(-50%);
  clip-path: polygon(0 12%, 92% 50%, 0 88%);
}

.speech-up .speech-bubble::after {
  width: 28px;
  height: 30px;
  top: -26px;
  left: 50%;
  transform: translateX(-50%);
  clip-path: polygon(50% 6%, 90% 100%, 10% 100%);
}

.speech-down .speech-bubble::after {
  width: 28px;
  height: 30px;
  bottom: -26px;
  left: 50%;
  transform: translateX(-50%);
  clip-path: polygon(10% 0, 90% 0, 50% 94%);
}

.speech-mint {
  --bubble-bg: linear-gradient(135deg, #f0fff4 0%, #dcfce7 100%);
  --bubble-border: rgba(34, 197, 94, 0.35);
  --bubble-text: #166534;
}

.speech-sky {
  --bubble-bg: linear-gradient(135deg, #f3f4ff 0%, #dbeafe 100%);
  --bubble-border: rgba(59, 130, 246, 0.35);
  --bubble-text: #1d4ed8;
}

.speech-sunrise {
  --bubble-bg: linear-gradient(135deg, #fff7ed 0%, #fbd5b5 100%);
  --bubble-border: rgba(251, 146, 60, 0.35);
  --bubble-text: #9a3412;
}

.speech-sunset {
  --bubble-bg: linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%);
  --bubble-border: rgba(251, 146, 60, 0.35);
  --bubble-text: #c2410c;
}

.speech-orchid {
  --bubble-bg: linear-gradient(135deg, #fdf4ff 0%, #f5d0fe 100%);
  --bubble-border: rgba(217, 70, 239, 0.35);
  --bubble-text: #86198f;
}

.speech-slate {
  --bubble-bg: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  --bubble-border: rgba(148, 163, 184, 0.4);
  --bubble-text: #1f2937;
}

.speech-sand {
  --bubble-bg: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
  --bubble-border: rgba(217, 119, 6, 0.4);
  --bubble-text: #92400e;
}

.speech-forest {
  --bubble-bg: linear-gradient(135deg, #ecfdf3 0%, #bbf7d0 100%);
  --bubble-border: rgba(34, 197, 94, 0.4);
  --bubble-text: #166534;
}
</style>
