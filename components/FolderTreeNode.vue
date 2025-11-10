<template>
  <div class="select-none" :style="{ marginLeft: `${depth * 1.0}rem` }">
    <div
      class="cursor-pointer flex items-center gap-1 hover:text-green-700 transition-colors py-0.5"
      role="button"
      @click="onClick"
    >
      <span class="w-5 inline-block text-center">{{ icon }}</span>
      <span :class="isFolder ? 'font-medium' : ''">{{ name }}</span>
    </div>

    <transition name="fade">
      <div v-if="isFolder && isOpen">
        <template v-for="child in childEntries" :key="child.key">
          <FolderTreeNode
            v-if="child.type === 'folder'"
            :name="child.name"
            :value="child.value"
            :path="child.path"
            :depth="depth + 1"
          />
          <div
            v-else
            class="flex items-center gap-1 py-0.5 transition-colors"
            :class="isInteractive ? 'cursor-pointer hover:text-green-700 hover:bg-green-50' : 'hover:text-green-700'"
            :style="{ marginLeft: `${(depth + 1) * 1.0}rem` }"
            @click="onFileClick(child)"
          >
            <span class="w-5 inline-block text-center">📄</span>
            <span>{{ child.name }}</span>
          </div>
        </template>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { computed, inject } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  value: { type: [Object, Array, String, Number, Boolean, null], default: null },
  path: { type: String, required: true },
  depth: { type: Number, default: 0 },
})

const api = inject('folderTree')
const openPaths = api?.openPaths
const togglePath = api?.togglePath
const isInteractive = api?.interactive || false
const handleFileClick = api?.onFileClick

const isFolder = computed(() => {
  const v = props.value
  return (v && typeof v === 'object') || Array.isArray(v)
})

const isOpen = computed(() => openPaths?.value?.has(props.path))
const icon = computed(() => (isFolder.value ? (isOpen.value ? '📂' : '📁') : '📄'))

const onClick = () => {
  if (isFolder.value && togglePath) togglePath(props.path)
}

const onFileClick = (child) => {
  if (isInteractive && handleFileClick) {
    handleFileClick(child.path, child.name)
  }
}

const childEntries = computed(() => {
  if (!isFolder.value) return []
  const v = props.value
  if (Array.isArray(v)) {
    return v.map((item, i) => {
      // Handle objects with name and children properties
      if (item && typeof item === 'object' && item.name) {
        return {
          type: item.children ? 'folder' : 'file',
          name: item.name,
          value: item.children || null,
          path: `${props.path}/${item.name}`,
          key: `${props.path}/${item.name}-${i}`,
        }
      }
      // Handle simple string/primitive values
      return {
        type: 'file',
        name: String(item),
        value: null,
        path: `${props.path}/${item}`,
        key: `${props.path}/${item}-${i}`,
      }
    })
  }
  const entries = Object.entries(v || {})
  const folders = entries
    .filter(([, val]) => (val && typeof val === 'object') || Array.isArray(val))
    .map(([k, val]) => ({
      type: 'folder',
      name: k,
      value: val,
      path: `${props.path}/${k}`,
      key: `${props.path}/${k}`,
    }))
  const files = entries
    .filter(([, val]) => !((val && typeof val === 'object') || Array.isArray(val)))
    .map(([k]) => ({
      type: 'file',
      name: k,
      value: null,
      path: `${props.path}/${k}`,
      key: `${props.path}/${k}`,
    }))
  const byName = (a, b) => a.name.localeCompare(b.name)
  return [...folders.sort(byName), ...files.sort(byName)]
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
