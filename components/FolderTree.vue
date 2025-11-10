<template>
  <div class="font-mono text-sm leading-snug">
    <FolderTreeNode
      v-for="([name, value], idx) in topEntries"
      :key="name + '-' + idx"
      :name="name"
      :value="value"
      :path="name"
      :depth="0"
    />
  </div>
</template>

<script setup>
import { computed, provide, ref, onMounted } from 'vue'
import FolderTreeNode from './FolderTreeNode.vue'

const props = defineProps({
  structure: { type: Object, required: false },
  data: { type: Array, required: false },
  // Automatically open folders up to this depth (1 = open top-level folders)
  defaultOpenDepth: { type: Number, default: 0 },
  // Enable interactive mode where clicking files emits events
  interactive: { type: Boolean, default: false },
})

const emit = defineEmits(['file-click'])

// Track open/closed state per unique path and provide to children
const openPaths = ref(new Set())
const togglePath = (path) => {
  if (openPaths.value.has(path)) openPaths.value.delete(path)
  else openPaths.value.add(path)
}

// Handle file clicks from child nodes
const onFileClick = (filePath, fileName) => {
  if (props.interactive) {
    emit('file-click', { path: filePath, name: fileName })
  }
}

provide('folderTree', { openPaths, togglePath, interactive: props.interactive, onFileClick })

const isFolderLike = (v) => (v && typeof v === 'object') || Array.isArray(v)
const topEntries = computed(() => {
  // Handle array format (for :data prop)
  if (props.data && Array.isArray(props.data)) {
    return props.data.map((item, idx) => [item.name, item.children || null])
  }
  
  // Handle object format (for :structure prop)
  const entries = Object.entries(props.structure || {})
  const folders = entries.filter(([, v]) => isFolderLike(v))
  const files = entries.filter(([, v]) => !isFolderLike(v))
  const byName = (a, b) => a[0].localeCompare(b[0])
  return [...folders.sort(byName), ...files.sort(byName)]
})

// Open the first folder level by default if requested
onMounted(() => {
  if (props.defaultOpenDepth >= 1) {
    const openFoldersAtDepth = (items, currentDepth, pathPrefix = '') => {
      if (currentDepth > props.defaultOpenDepth) return
      
      for (const item of items) {
        if (item.children && (Array.isArray(item.children) || typeof item.children === 'object')) {
          const itemPath = pathPrefix ? `${pathPrefix}/${item.name}` : item.name
          openPaths.value.add(itemPath)
          
          // Recursively open children if we haven't reached max depth
          if (currentDepth < props.defaultOpenDepth && Array.isArray(item.children)) {
            openFoldersAtDepth(item.children, currentDepth + 1, itemPath)
          }
        }
      }
    }
    
    // Handle array format (for :data prop)
    if (props.data && Array.isArray(props.data)) {
      openFoldersAtDepth(props.data, 1)
    } else if (props.structure) {
      // Handle object format (for :structure prop)
      for (const [name, value] of Object.entries(props.structure || {})) {
        if (isFolderLike(value)) {
          openPaths.value.add(name)
        }
      }
    }
  }
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.18s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
