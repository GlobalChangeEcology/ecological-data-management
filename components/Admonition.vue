<script setup>
import { computed, useSlots } from 'vue'
import '../styles/admonition.css'

const props = defineProps({
  type: {
    type: String,
    default: 'info',
  },
  title: {
    type: String,
    default: '',
  },
  width: {
    type: String,
    default: '100%',
  },
  rotate: {
    type: Number, // Rotation angle in degrees
    default: 0,
  },
})

const admontype = computed(() => {
  switch (props.type) {
    case 'important':
      return {
        title: props.title || 'Important',
        class: 'admonition important',
        emoji: '📘',
      }
    case 'tip':
      return {
        title: props.title || 'Tip',
        class: 'admonition tip',
        emoji: '🌿',
      }
    case 'warning':
      return {
        title: props.title || 'Warning',
        class: 'admonition warning',
        emoji: '⚠️',
      }
    case 'caution':
      return {
        title: props.title || 'Caution',
        class: 'admonition caution',
        emoji: '🚫',
      }
    case 'info':
    default:
      return {
        title: props.title || 'Note',
        class: 'admonition info',
        emoji: '💡',
      }
  }
})

// Support simple markdown-like bold/italic in plain-text slots.
// Reason: when using component tags directly in Markdown files, the inner
// content is often passed as raw text (CommonMark treats HTML blocks specially),
// so `**bold**` isn't converted. We perform a small, safe transformation:
//  - **text** and __text__ -> <strong>text</strong>
//  - single newlines -> <br>, double newlines -> paragraph
// If the slot contains non-text VNodes (components/HTML), we render the slot as-is.
const slots = useSlots()
const renderedHtml = computed(() => {
  const nodes = slots.default ? slots.default() : []
  if (!nodes || nodes.length === 0) return null

  // If any node has a non-string child (e.g. elements/components), bail out
  const allText = nodes.every((n) => typeof n.children === 'string' || typeof n.children === 'number')
  if (!allText) return null

  const raw = nodes.map((n) => String(n.children)).join('')
  if (!raw) return ''

  // Replace bold/strong markers
  let html = raw
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/__(.+?)__/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/_(.+?)_/g, '<em>$1</em>')

  // Turn paragraphs: double newline -> paragraph, single newline -> <br />
  const paras = html.split(/\n\s*\n/).map(p => `<p>${p.replace(/\n/g, '<br/>')}</p>`).join('')
  return paras
})
</script>

<template>
  <div
    :class="admontype.class"
    :style="{ width: width, transform: `rotate(${rotate}deg)` }"
  >
    <span class="admonition-emoji" aria-hidden="true">{{ admontype.emoji }}</span>
    <div class="admonition-header">
      <strong>{{ admontype.title }}</strong>
    </div>
    <div class="admonition-content">
      <!-- If we produced HTML from a plain-text slot, inject it. Otherwise render slot nodes normally. -->
      <template v-if="renderedHtml !== null">
        <div v-html="renderedHtml"></div>
      </template>
      <template v-else>
        <slot></slot>
      </template>
    </div>
  </div>
</template>

<style scoped>
/* Keep only minimal fallbacks; main styles in styles/admonition.css */
.admonition { position: relative; }
.admonition-header { font-weight: 700; margin-bottom: 0.35rem; }
.admonition-emoji { position: absolute; top: 14px; left: 14px; font-size: 1.25rem; opacity: 0.9; }
</style>

