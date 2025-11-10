<template>
  <span class="badge" :class="classes" :style="styleVars">
    <Icon v-if="icon" :icon="icon" class="icon" />
    <slot>{{ text }}</slot>
  </span>
  </template>
  
  <script setup lang="ts">
  import { computed } from 'vue'
  import { Icon } from '@iconify/vue'
  
  const props = defineProps({
    text: { type: String, default: '' },
    variant: { type: String, default: 'accent' }, // accent | neutral | success | warning | danger | info
    outline: { type: Boolean, default: false },
    pill: { type: Boolean, default: true },
    icon: { type: String, default: '' },
    color: { type: String, default: '' }, // override color
  })
  
  const classes = computed(() => [
    props.pill ? 'pill' : '',
    props.outline ? 'outline' : 'solid',
    `variant-${props.variant}`,
  ])
  
  const styleVars = computed(() => ({
    '--badge-color': props.color || 'var(--slidev-theme-accent, #6BA368)',
  }))
  </script>
  
  <style scoped>
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    font-size: 12px;
    font-weight: 600;
    line-height: 1;
    border-radius: 8px;
    border: 1px solid transparent;
    vertical-align: middle;
    user-select: none;
  }
  .badge.pill { border-radius: 999px; }
  .badge .icon { font-size: 14px; opacity: 0.9; }
  
  /* Solid */
  .solid.variant-accent { background: var(--badge-color); color: #fff; }
  .solid.variant-neutral { background: #e5e7eb; color: #111827; }
  .solid.variant-success { background: #10b981; color: #fff; }
  .solid.variant-warning { background: #f59e0b; color: #111827; }
  .solid.variant-danger { background: #ef4444; color: #fff; }
  .solid.variant-info { background: #3b82f6; color: #fff; }
  
  /* Outline */
  .outline.variant-accent { color: var(--badge-color); border-color: var(--badge-color); }
  .outline.variant-neutral { color: #374151; border-color: #d1d5db; }
  .outline.variant-success { color: #047857; border-color: #34d399; }
  .outline.variant-warning { color: #92400e; border-color: #fbbf24; }
  .outline.variant-danger { color: #991b1b; border-color: #f87171; }
  .outline.variant-info { color: #1e40af; border-color: #93c5fd; }
  </style>
