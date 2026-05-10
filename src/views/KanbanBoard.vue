<template>
  <div class="h-full flex flex-col space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold">Kanban Board</h1>
        <p class="text-slate-500 dark:text-slate-400">Drag and drop tasks to update their status.</p>
      </div>
      <button class="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 transition-all">
        <PlusIcon class="w-4 h-4" />
        <span>Add Task</span>
      </button>
    </div>

    <!-- Board -->
    <div class="flex-1 flex gap-6 overflow-x-auto pb-4 min-h-[500px]">
      <div 
        v-for="column in columns" 
        :key="column.id"
        class="flex-shrink-0 w-80 flex flex-col"
      >
        <div class="flex items-center justify-between mb-4 px-2">
          <div class="flex items-center gap-2">
            <h3 class="font-bold text-slate-700 dark:text-slate-200">{{ column.title }}</h3>
            <span class="bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs px-2 py-0.5 rounded-full">
              {{ getTasksByStatus(column.id).length }}
            </span>
          </div>
          <button class="p-1 text-slate-400 hover:text-slate-600">
            <PlusIcon class="w-4 h-4" />
          </button>
        </div>

        <draggable
          class="flex-1 space-y-4 p-2 bg-slate-100/50 dark:bg-slate-900/50 rounded-2xl border-2 border-dashed border-transparent hover:border-slate-200 dark:hover:border-slate-800 transition-colors overflow-y-auto"
          :list="getTasksByStatus(column.id)"
          group="tasks"
          item-key="id"
          @change="(e) => handleMove(e, column.id)"
        >
          <template #item="{ element }">
            <TaskCard :task="element" />
          </template>
        </draggable>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import draggable from 'vuedraggable'
import { useTaskStore } from '../stores/tasks'
import TaskCard from '../components/TaskCard.vue'
import { PlusIcon } from 'lucide-vue-next'

const taskStore = useTaskStore()

const columns = [
  { id: 'pending', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'completed', title: 'Done' }
]

const getTasksByStatus = (status) => {
  return taskStore.tasks.filter(t => t.status === status)
}

const handleMove = (evt, newStatus) => {
  if (evt.added) {
    const task = evt.added.element
    taskStore.updateTaskStatus(task.id, newStatus)
  }
}
</script>

<style scoped>
/* Customizing draggable ghost class */
.sortable-ghost {
  opacity: 0.5;
  background: #cbd5e1;
}
</style>
