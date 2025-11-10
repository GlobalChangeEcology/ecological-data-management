<script setup lang="ts">
import { computed, useSlots } from 'vue'

// Define props for the layout
const props = defineProps({
  image: {
    type: String,
    default: '', // Optional image source when no slot provided
  },
  class: {
    type: String,
    default: '', // Optional additional classes for the content section
  },
  backgroundSize: {
    type: String,
    default: 'cover', // Default background size for the image
  },
  imageSize: {
    type: String,
    default: '100%', // Default size of the image container (50% width)
  },
  // Control the grid column widths (content | image)
  contentWidth: {
    type: String,
    default: '1fr',
  },
  imageWidth: {
    type: String,
    default: '1fr',
  },
  // Simple ratio option for common layouts (e.g., "2:1", "3:1", "1:2")
  ratio: {
    type: String,
    default: '', // When empty, uses contentWidth/imageWidth props
  },
})

const slots = useSlots()
const hasImageSlot = computed(() => !!slots.image)

// Compute the style for the image container
const imageContainerStyle = computed(() => ({
  width: props.imageSize, // Dynamically set the width of the image container
  height: '100%', // Ensure the container takes the full height
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}))

// Compute the style for the image itself
const imageStyle = computed(() => ({
  backgroundImage: props.image ? `url(${props.image})` : 'none',
  backgroundSize: props.backgroundSize,
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  width: '100%',
  height: '100%',
}))

// Compute the style for the wrapper grid to control column sizes
const wrapperStyle = computed(() => {
  // If ratio prop is provided, parse it and override contentWidth/imageWidth
  if (props.ratio) {
    const [contentRatio, imageRatio] = props.ratio.split(':').map(Number)
    if (contentRatio && imageRatio) {
      return {
        gridTemplateColumns: `${contentRatio}fr ${imageRatio}fr`,
      }
    }
  }
  
  // Fall back to explicit contentWidth/imageWidth props
  return {
    gridTemplateColumns: `${props.contentWidth} ${props.imageWidth}`,
  }
})
</script>

<template>
  <div class="grid grid-cols-2 gap-6 w-full h-full slidev-layout default" :style="wrapperStyle">
    <!-- Content Section -->
    <div class="content">
      <slot />
    </div>
    <!-- Image Section -->
    <div class="image-container" :style="imageContainerStyle">
      <slot name="image">
        <div class="image" :style="imageStyle"></div>
      </slot>
    </div>
    <ProgressBar />
  </div>
</template>

<style scoped>
.content {
  padding: 1rem 1.5rem;
  max-width: 90%;
}

.image-container {
  padding: 0.5rem;
}

.image {
  border-radius: 12px;
  border: 1px solid rgba(0,0,0,0.06);
  box-shadow: 0 8px 24px rgba(0,0,0,0.06);
}
</style>

