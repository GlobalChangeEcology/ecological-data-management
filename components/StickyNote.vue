<template>
  <div 
    class="sticky-note" 
    :class="[colorScheme || color, size]"
    :style="noteStyle"
  >
    <div class="sticky-note-header" v-if="title">
      <h4>{{ title }}</h4>
    </div>
    <div class="sticky-note-content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  color: {
    type: String,
    default: 'yellow-light',
    validator: (value) => [
      'yellow-light',
      'yellow',
      'blue-light',
      'blue',
      'green-light',
      'green',
      'pink-light',
      'pink',
      'orange-light',
      'orange',
      'red-light',
      'red',
    ].includes(value),
  },
  colorScheme: {
    type: String,
    default: '',
    // Custom color schemes override the default color prop
  },
  size: {
    type: String,
    default: 'medium',
    validator: (value) => ['small', 'medium', 'large'].includes(value),
  },
  rotation: {
    type: String,
    default: 'rotate(-1deg)', // Default slight rotation
  },
  width: {
    type: String,
    default: 'auto',
  },
  height: {
    type: String,
    default: 'auto',
  },
})

const noteStyle = computed(() => ({
  transform: props.rotation,
  width: props.width,
  height: props.height,
}))
</script>

<style scoped>
.sticky-note {
  position: relative;
  padding: 1rem;
  margin: 1rem 0;
  border-radius: 2px; /* More square corners like real sticky notes */
  box-shadow: 
    0 2px 4px rgba(0, 0, 0, 0.1),
    0 4px 8px rgba(0, 0, 0, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
  font-family: 'Inter', sans-serif;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  display: flex;
  flex-direction: column;
  /* Paper-like texture */
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(0,0,0,0.03) 1px, transparent 0);
  background-size: 20px 20px;
  /* Slightly thicker appearance */
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.sticky-note:hover {
  transform: rotate(0deg) !important;
  box-shadow: 
    0 4px 8px rgba(0, 0, 0, 0.15),
    0 8px 16px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.4);
}

.sticky-note::before {
  content: '';
  position: absolute;
  top: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 16px;
  background: linear-gradient(135deg, 
    rgba(255, 255, 255, 0.8) 0%, 
    rgba(200, 200, 200, 0.4) 50%, 
    rgba(150, 150, 150, 0.6) 100%);
  border-radius: 2px;
  box-shadow: 
    0 1px 2px rgba(0, 0, 0, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.5);
  /* Tape-like texture */
  background-image: linear-gradient(90deg, 
    transparent 0%, 
    rgba(255, 255, 255, 0.2) 25%, 
    transparent 50%, 
    rgba(255, 255, 255, 0.2) 75%, 
    transparent 100%);
}

.sticky-note-header h4 {
  margin: 0 0 0.5rem 0;
  font-weight: 600;
  font-size: 1.1em;
}

.sticky-note-content {
  font-size: 0.9em;
  line-height: 1.4;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

/* Color variations - more paper-like with subtle texture */
.yellow-light {
  background-color: #fff8dc;
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(218, 165, 32, 0.02) 1px, transparent 0),
    linear-gradient(135deg, rgba(255, 248, 220, 0.8) 0%, rgba(255, 235, 155, 0.3) 100%);
  background-size: 20px 20px, 100% 100%;
  border: 1px solid rgba(218, 165, 32, 0.3);
  color: #8b4513;
}

.yellow {
  background-color: #ffeaa7;
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(218, 165, 32, 0.03) 1px, transparent 0),
    linear-gradient(135deg, rgba(255, 234, 167, 0.9) 0%, rgba(255, 211, 105, 0.4) 100%);
  background-size: 20px 20px, 100% 100%;
  border: 1px solid rgba(218, 165, 32, 0.4);
  color: #8b4513;
}

.blue-light {
  background-color: #e3f2fd;
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(33, 150, 243, 0.02) 1px, transparent 0),
    linear-gradient(135deg, rgba(227, 242, 253, 0.8) 0%, rgba(187, 222, 251, 0.3) 100%);
  background-size: 20px 20px, 100% 100%;
  border: 1px solid rgba(33, 150, 243, 0.3);
  color: #1565c0;
}

.blue {
  background-color: #bbdefb;
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(33, 150, 243, 0.03) 1px, transparent 0),
    linear-gradient(135deg, rgba(187, 222, 251, 0.9) 0%, rgba(144, 202, 249, 0.4) 100%);
  background-size: 20px 20px, 100% 100%;
  border: 1px solid rgba(33, 150, 243, 0.4);
  color: #1565c0;
}

.green-light {
  background-color: #e8f5e8;
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(76, 175, 80, 0.02) 1px, transparent 0),
    linear-gradient(135deg, rgba(232, 245, 232, 0.8) 0%, rgba(200, 230, 201, 0.3) 100%);
  background-size: 20px 20px, 100% 100%;
  border: 1px solid rgba(76, 175, 80, 0.3);
  color: #2e7d32;
}

.green {
  background-color: #c8e6c9;
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(76, 175, 80, 0.03) 1px, transparent 0),
    linear-gradient(135deg, rgba(200, 230, 201, 0.9) 0%, rgba(165, 214, 167, 0.4) 100%);
  background-size: 20px 20px, 100% 100%;
  border: 1px solid rgba(76, 175, 80, 0.4);
  color: #2e7d32;
}

.pink-light {
  background-color: #fce4ec;
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(233, 30, 99, 0.02) 1px, transparent 0),
    linear-gradient(135deg, rgba(252, 228, 236, 0.8) 0%, rgba(248, 187, 208, 0.3) 100%);
  background-size: 20px 20px, 100% 100%;
  border: 1px solid rgba(233, 30, 99, 0.3);
  color: #ad1457;
}

.pink {
  background-color: #f8bbd0;
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(233, 30, 99, 0.03) 1px, transparent 0),
    linear-gradient(135deg, rgba(248, 187, 208, 0.9) 0%, rgba(244, 143, 177, 0.4) 100%);
  background-size: 20px 20px, 100% 100%;
  border: 1px solid rgba(233, 30, 99, 0.4);
  color: #ad1457;
}

.orange-light {
  background-color: #fff3e0;
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(255, 152, 0, 0.02) 1px, transparent 0),
    linear-gradient(135deg, rgba(255, 243, 224, 0.8) 0%, rgba(255, 204, 128, 0.3) 100%);
  background-size: 20px 20px, 100% 100%;
  border: 1px solid rgba(255, 152, 0, 0.3);
  color: #ef6c00;
}

.orange {
  background-color: #ffcc80;
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(255, 152, 0, 0.03) 1px, transparent 0),
    linear-gradient(135deg, rgba(255, 204, 128, 0.9) 0%, rgba(255, 183, 77, 0.4) 100%);
  background-size: 20px 20px, 100% 100%;
  border: 1px solid rgba(255, 152, 0, 0.4);
  color: #ef6c00;
}

.red-light {
  background-color: #ffebee;
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(244, 67, 54, 0.02) 1px, transparent 0),
    linear-gradient(135deg, rgba(255, 235, 238, 0.8) 0%, rgba(255, 205, 210, 0.3) 100%);
  background-size: 20px 20px, 100% 100%;
  border: 1px solid rgba(244, 67, 54, 0.3);
  color: #c62828;
}

.red {
  background-color: #ffcdd2;
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(244, 67, 54, 0.03) 1px, transparent 0),
    linear-gradient(135deg, rgba(255, 205, 210, 0.9) 0%, rgba(239, 154, 154, 0.4) 100%);
  background-size: 20px 20px, 100% 100%;
  border: 1px solid rgba(244, 67, 54, 0.4);
  color: #c62828;
}

/* Custom color schemes for more control - enhanced paper-like */
.custom-yellow-light-scheme {
  background-color: #fff8dc;
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(218, 165, 32, 0.02) 1px, transparent 0),
    linear-gradient(135deg, rgba(255, 248, 220, 0.9) 0%, rgba(255, 235, 155, 0.4) 100%);
  background-size: 20px 20px, 100% 100%;
  border: 2px solid rgba(218, 165, 32, 0.4);
  color: #8b4513;
  box-shadow: 
    0 2px 4px rgba(218, 165, 32, 0.1),
    0 4px 8px rgba(0, 0, 0, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.custom-blue-light-scheme {
  background-color: #e3f2fd;
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(33, 150, 243, 0.02) 1px, transparent 0),
    linear-gradient(135deg, rgba(227, 242, 253, 0.9) 0%, rgba(187, 222, 251, 0.4) 100%);
  background-size: 20px 20px, 100% 100%;
  border: 2px solid rgba(33, 150, 243, 0.4);
  color: #1565c0;
  box-shadow: 
    0 2px 4px rgba(33, 150, 243, 0.1),
    0 4px 8px rgba(0, 0, 0, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.custom-green-light-scheme {
  background-color: #e8f5e8;
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(76, 175, 80, 0.02) 1px, transparent 0),
    linear-gradient(135deg, rgba(232, 245, 232, 0.9) 0%, rgba(200, 230, 201, 0.4) 100%);
  background-size: 20px 20px, 100% 100%;
  border: 2px solid rgba(76, 175, 80, 0.4);
  color: #2e7d32;
  box-shadow: 
    0 2px 4px rgba(76, 175, 80, 0.1),
    0 4px 8px rgba(0, 0, 0, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.custom-pink-light-scheme {
  background-color: #fce4ec;
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(233, 30, 99, 0.02) 1px, transparent 0),
    linear-gradient(135deg, rgba(252, 228, 236, 0.9) 0%, rgba(248, 187, 208, 0.4) 100%);
  background-size: 20px 20px, 100% 100%;
  border: 2px solid rgba(233, 30, 99, 0.4);
  color: #ad1457;
  box-shadow: 
    0 2px 4px rgba(233, 30, 99, 0.1),
    0 4px 8px rgba(0, 0, 0, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.custom-red-light-scheme {
  background-color: #ffebee;
  background-image: 
    radial-gradient(circle at 1px 1px, rgba(244, 67, 54, 0.02) 1px, transparent 0),
    linear-gradient(135deg, rgba(255, 235, 238, 0.9) 0%, rgba(255, 205, 210, 0.4) 100%);
  background-size: 20px 20px, 100% 100%;
  border: 2px solid rgba(244, 67, 54, 0.4);
  color: #c62828;
  box-shadow: 
    0 2px 4px rgba(244, 67, 54, 0.1),
    0 4px 8px rgba(0, 0, 0, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

/* Size variations */
.small {
  padding: 0.75rem;
  font-size: 0.85em;
}

.medium {
  padding: 1rem;
  font-size: 0.9em;
}

.large {
  padding: 1.25rem;
  font-size: 1em;
}
</style>