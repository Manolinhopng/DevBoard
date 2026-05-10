<template>
  <div class="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 group relative">
    <div class="flex justify-between items-start mb-3">
      <span class="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider" :class="priorityClasses">
        {{ task.priority }}
      </span>
      <div class="relative">
        <button @click.stop="menuOpen = !menuOpen" class="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1">
          <MoreHorizontalIcon class="w-4 h-4" />
        </button>
        <div v-if="menuOpen" class="absolute right-0 top-7 z-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl overflow-hidden w-32">
          <button @click.stop="$emit('edit', task); menuOpen = false" class="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <PencilIcon class="w-3.5 h-3.5" /> Edit
          </button>
          <button @click.stop="$emit('delete', task.id); menuOpen = false" class="flex items-center gap-2 w-full px-3 py-2 text-sm text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors">
            <TrashIcon class="w-3.5 h-3.5" /> Delete
          </button>
        </div>
      </div>
    </div>

    <h4 class="text-sm font-bold mb-1.5 text-slate-800 dark:text-slate-100 cursor-grab">{{ task.title }}</h4>
    <p class="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">{{ task.description }}</p>

    <div class="flex items-center justify-between pt-3 border-t border-slate-50 dark:border-slate-800">
      <div class="flex items-center gap-1.5 text-slate-400">
        <CalendarIcon class="w-3 h-3" />
        <span class="text-[10px]">{{ task.dueDate || 'No date' }}</span>
      </div>

      <!-- Assigned Member Avatars -->
      <div class="flex -space-x-2">
        <template v-if="assignedMembers.length">
          <img
            v-for="m in assignedMembers.slice(0, 3)"
            :key="m.id"
            :src="getMemberAvatar(m)"
            :title="m.name"
            class="w-6 h-6 rounded-full border-2 border-white dark:border-slate-900 shadow-sm"
          />
          <div v-if="assignedMembers.length > 3"
            class="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 border-2 border-white dark:border-slate-900 flex items-center justify-center text-[8px] font-bold text-slate-600">
            +{{ assignedMembers.length - 3 }}
          </div>
        </template>
        <span v-else class="text-[10px] text-slate-400 italic">Unassigned</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { MoreHorizontalIcon, CalendarIcon, PencilIcon, TrashIcon } from 'lucide-vue-next'
import { useTaskStore } from '../stores/tasks'
import { getMemberAvatar } from '../composables/useMemberAvatar'

const props = defineProps({ task: { type: Object, required: true } })
defineEmits(['edit', 'delete'])

const taskStore = useTaskStore()
const menuOpen = ref(false)

const assignedMembers = computed(() =>
  (props.task.assigneeIds || []).map(id => taskStore.members.find(m => m.id === id)).filter(Boolean)
)

const priorityClasses = computed(() => ({
  high: 'bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400',
  medium: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
  low: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400',
}[props.task.priority] || 'bg-slate-100 text-slate-600'))
</script>
