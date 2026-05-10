<template>
  <div class="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 group">
    <div class="flex justify-between items-start mb-4">
      <div class="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg"
        :style="{ backgroundColor: project.color || '#3b82f6' }">
        <FolderIcon class="w-6 h-6" />
      </div>
      <div class="relative">
        <button @click="menuOpen = !menuOpen" class="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
          <MoreVerticalIcon class="w-5 h-5" />
        </button>
        <div v-if="menuOpen" class="absolute right-0 top-8 z-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl w-36 overflow-hidden">
          <button @click="$emit('edit', project); menuOpen = false" class="flex items-center gap-2 w-full px-3 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <PencilIcon class="w-3.5 h-3.5" /> Edit Project
          </button>
          <button @click="$emit('delete', project.id); menuOpen = false" class="flex items-center gap-2 w-full px-3 py-2.5 text-sm text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors">
            <TrashIcon class="w-3.5 h-3.5" /> Delete
          </button>
        </div>
      </div>
    </div>

    <h3 class="text-lg font-bold mb-1 group-hover:text-primary-600 transition-colors">{{ project.name }}</h3>
    <p class="text-sm text-slate-500 dark:text-slate-400 mb-6 line-clamp-2">
      {{ project.description || 'No description provided.' }}
    </p>

    <div class="space-y-4">
      <div class="flex justify-between items-center text-sm">
        <span class="text-slate-500">Progress</span>
        <span class="font-semibold">{{ project.progress }}%</span>
      </div>
      <div class="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div class="h-full rounded-full transition-all duration-1000 ease-out"
          :style="{ width: `${project.progress}%`, backgroundColor: project.color || '#3b82f6' }">
        </div>
      </div>
      <div class="flex justify-between items-center pt-2">
        <div class="flex -space-x-2">
          <img v-for="i in 3" :key="i" :src="`https://i.pravatar.cc/150?u=${project.id + i}`"
            class="w-7 h-7 rounded-full border-2 border-white dark:border-slate-900" />
          <div class="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-white dark:border-slate-900 flex items-center justify-center text-[10px] font-bold text-slate-500">
            +2
          </div>
        </div>
        <div class="flex items-center gap-1 text-xs text-slate-500">
          <CalendarIcon class="w-3 h-3" /><span>Dec 24</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { FolderIcon, MoreVerticalIcon, CalendarIcon, PencilIcon, TrashIcon } from 'lucide-vue-next'

defineProps({ project: { type: Object, required: true } })
defineEmits(['edit', 'delete'])
const menuOpen = ref(false)
</script>
