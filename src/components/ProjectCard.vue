<template>
  <div class="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 group">
    <!-- Header -->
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

    <!-- Name & Description -->
    <h3 class="text-lg font-bold mb-1 group-hover:text-primary-600 transition-colors">{{ project.name }}</h3>
    <p class="text-sm text-slate-500 dark:text-slate-400 mb-5 line-clamp-2">
      {{ project.description || 'No description provided.' }}
    </p>

    <!-- Progress -->
    <div class="space-y-2 mb-4">
      <div class="flex justify-between items-center text-sm">
        <span class="text-slate-500 font-medium">Progress</span>
        <span class="font-bold">{{ dynamicProgress }}%</span>
      </div>
      <div class="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div class="h-full rounded-full transition-all duration-700 ease-out"
          :style="{ width: `${dynamicProgress}%`, backgroundColor: project.color || '#3b82f6' }"></div>
      </div>
    </div>

    <!-- Task Status Badges -->
    <div class="flex flex-wrap gap-1.5 mb-4">
      <span class="flex items-center gap-1 px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium text-slate-500">
        <span class="w-1.5 h-1.5 rounded-full bg-slate-400 inline-block"></span>
        {{ pendingCount }} pendiente{{ pendingCount !== 1 ? 's' : '' }}
      </span>
      <span class="flex items-center gap-1 px-2 py-0.5 bg-blue-50 dark:bg-blue-900/20 rounded-full text-xs font-medium text-blue-600 dark:text-blue-400">
        <span class="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block"></span>
        {{ inProgressCount }} en progreso
      </span>
      <span class="flex items-center gap-1 px-2 py-0.5 bg-emerald-50 dark:bg-emerald-900/20 rounded-full text-xs font-medium text-emerald-600 dark:text-emerald-400">
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
        {{ completedCount }} completada{{ completedCount !== 1 ? 's' : '' }}
      </span>
    </div>

    <!-- Mini Task List -->
    <div v-if="projectTasks.length > 0" class="space-y-1.5 mb-4">
      <div v-for="task in projectTasks.slice(0, 3)" :key="task.id"
        class="flex items-center gap-2 text-xs p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg">
        <span class="w-1.5 h-1.5 rounded-full flex-shrink-0" :class="{
          'bg-slate-400': task.status === 'pending',
          'bg-blue-500': task.status === 'in-progress',
          'bg-emerald-500': task.status === 'completed',
        }"></span>
        <span class="truncate text-slate-600 dark:text-slate-300 flex-1"
          :class="{ 'line-through text-slate-400': task.status === 'completed' }">
          {{ task.title }}
        </span>
        <!-- Task assignees mini avatars -->
        <div class="flex -space-x-1 flex-shrink-0">
          <img v-for="memberId in (task.assigneeIds || []).slice(0, 2)" :key="memberId"
            :src="getMemberAvatar(getMemberById(memberId))"
            :title="getMemberById(memberId)?.name"
            class="w-4 h-4 rounded-full border border-white dark:border-slate-900" />
        </div>
      </div>
      <p v-if="projectTasks.length > 3" class="text-xs text-slate-400 pl-2">
        +{{ projectTasks.length - 3 }} more task{{ projectTasks.length - 3 !== 1 ? 's' : '' }}
      </p>
    </div>
    <div v-else class="text-xs text-slate-400 italic mb-4 p-2">No tasks assigned yet.</div>

    <!-- Footer: Assigned Members -->
    <div class="flex justify-between items-center pt-3 border-t border-slate-100 dark:border-slate-800">
      <div class="flex -space-x-2">
        <template v-if="assignedMembers.length">
          <img
            v-for="m in assignedMembers.slice(0, 4)"
            :key="m.id"
            :src="getMemberAvatar(m)"
            :title="`${m.name} — ${m.role}`"
            class="w-8 h-8 rounded-full border-2 border-white dark:border-slate-900 shadow-sm hover:z-10 hover:scale-110 transition-transform cursor-pointer"
          />
          <div v-if="assignedMembers.length > 4"
            class="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 border-2 border-white dark:border-slate-900 flex items-center justify-center text-xs font-bold text-slate-500">
            +{{ assignedMembers.length - 4 }}
          </div>
        </template>
        <span v-else class="text-xs text-slate-400 italic">No members assigned</span>
      </div>
      <div class="flex items-center gap-1 text-xs text-slate-500 font-medium">
        <CheckSquareIcon class="w-3.5 h-3.5" />
        {{ completedCount }}/{{ totalTasks }} done
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { FolderIcon, MoreVerticalIcon, PencilIcon, TrashIcon, CheckSquareIcon } from 'lucide-vue-next'
import { useTaskStore } from '../stores/tasks'
import { getMemberAvatar } from '../composables/useMemberAvatar'

const props = defineProps({ project: { type: Object, required: true } })
defineEmits(['edit', 'delete'])

const taskStore = useTaskStore()
const menuOpen = ref(false)

const getMemberById = (id) => taskStore.members.find(m => m.id === id)
const assignedMembers = computed(() =>
  (props.project.memberIds || []).map(id => getMemberById(id)).filter(Boolean)
)
const projectTasks = computed(() => taskStore.tasks.filter(t => t.projectId === props.project.id))
const completedCount = computed(() => projectTasks.value.filter(t => t.status === 'completed').length)
const inProgressCount = computed(() => projectTasks.value.filter(t => t.status === 'in-progress').length)
const pendingCount = computed(() => projectTasks.value.filter(t => t.status === 'pending').length)
const totalTasks = computed(() => projectTasks.value.length)
const dynamicProgress = computed(() => {
  if (!totalTasks.value) return props.project.progress || 0
  return Math.round((completedCount.value / totalTasks.value) * 100)
})
</script>
