<template>
  <div class="h-full flex flex-col space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold">Kanban Board</h1>
        <p class="text-slate-500 dark:text-slate-400">Drag and drop to update task status.</p>
      </div>
      <button @click="openCreate()" class="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/25">
        <PlusIcon class="w-4 h-4" /><span>Add Task</span>
      </button>
    </div>

    <!-- Board -->
    <div class="flex gap-6 overflow-x-auto pb-4 min-h-[500px]">
      <div v-for="col in columns" :key="col.id" class="flex-shrink-0 w-80 flex flex-col">
        <div class="flex items-center justify-between mb-4 px-2">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full" :style="{ backgroundColor: col.color }"></span>
            <h3 class="font-bold text-slate-700 dark:text-slate-200">{{ col.title }}</h3>
            <span class="bg-slate-200 dark:bg-slate-800 text-slate-500 text-xs px-2 py-0.5 rounded-full">
              {{ taskStore.tasksByStatus(col.id).length }}
            </span>
          </div>
          <button @click="openCreate(col.id)" class="p-1 text-slate-400 hover:text-slate-600">
            <PlusIcon class="w-4 h-4" />
          </button>
        </div>
        <draggable
          class="flex-1 space-y-3 p-2 bg-slate-100/50 dark:bg-slate-900/50 rounded-2xl border-2 border-dashed border-transparent hover:border-slate-200 dark:hover:border-slate-800 transition-colors overflow-y-auto min-h-[200px]"
          :list="taskStore.tasksByStatus(col.id)"
          group="tasks"
          item-key="id"
          @change="(e) => handleMove(e, col.id)"
        >
          <template #item="{ element }">
            <TaskCard :task="element" @edit="openEdit" @delete="confirmDelete" />
          </template>
        </draggable>
      </div>
    </div>

    <!-- Task Modal -->
    <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div class="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl p-8 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-xl font-bold">{{ editTarget ? 'Edit Task' : 'Create Task' }}</h3>
          <button @click="closeModal" class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl">
            <XIcon class="w-5 h-5" />
          </button>
        </div>

        <form @submit.prevent="submitTask" class="space-y-4">
          <div>
            <label class="text-sm font-medium">Title *</label>
            <input v-model="form.title" required type="text" placeholder="Task title..."
              class="mt-1 w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
          </div>
          <div>
            <label class="text-sm font-medium">Description</label>
            <textarea v-model="form.description" rows="2" placeholder="Describe the task..."
              class="mt-1 w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm resize-none"></textarea>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="text-sm font-medium">Priority</label>
              <select v-model="form.priority" class="mt-1 w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label class="text-sm font-medium">Status</label>
              <select v-model="form.status" class="mt-1 w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm">
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="text-sm font-medium">Project</label>
              <select v-model="form.projectId" class="mt-1 w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm">
                <option :value="null">None</option>
                <option v-for="p in taskStore.projects" :key="p.id" :value="p.id">{{ p.name }}</option>
              </select>
            </div>
            <div>
              <label class="text-sm font-medium">Due Date</label>
              <input v-model="form.dueDate" type="date" class="mt-1 w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
            </div>
          </div>

          <!-- Assignees -->
          <div>
            <label class="text-sm font-medium block mb-2">Assign Members</label>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="m in taskStore.members"
                :key="m.id"
                type="button"
                @click="toggleAssignee(m.id)"
                :title="m.name + ' — ' + m.role"
                class="relative flex-shrink-0 transition-transform hover:scale-105"
              >
                <img
                  :src="getMemberAvatar(m)"
                  class="w-10 h-10 rounded-full border-2 transition-all duration-200"
                  :class="form.assigneeIds.includes(m.id)
                    ? 'border-primary-500 ring-2 ring-primary-400/40 opacity-100'
                    : 'border-slate-200 dark:border-slate-700 opacity-50'"
                />
                <span v-if="form.assigneeIds.includes(m.id)"
                  class="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-primary-500 rounded-full flex items-center justify-center">
                  <CheckIcon class="w-2.5 h-2.5 text-white" />
                </span>
              </button>
            </div>
            <p v-if="form.assigneeIds.length" class="mt-2 text-xs text-slate-500">
              {{ form.assigneeIds.map(id => taskStore.members.find(m => m.id === id)?.name).filter(Boolean).join(', ') }}
            </p>
          </div>

          <div class="flex gap-3 pt-2">
            <button type="button" @click="closeModal" class="flex-1 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              Cancel
            </button>
            <button type="submit" class="flex-1 py-2.5 bg-primary-600 text-white rounded-xl font-semibold text-sm hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/25">
              {{ editTarget ? 'Save Changes' : 'Create Task' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Delete Confirmation -->
    <div v-if="deleteId !== null" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div class="bg-white dark:bg-slate-900 w-full max-w-sm rounded-3xl p-8 shadow-2xl border border-slate-200 dark:border-slate-800 text-center">
        <div class="w-14 h-14 bg-rose-100 dark:bg-rose-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <TrashIcon class="w-7 h-7 text-rose-500" />
        </div>
        <h3 class="text-lg font-bold mb-2">Delete Task?</h3>
        <p class="text-slate-500 text-sm mb-6">This action cannot be undone.</p>
        <div class="flex gap-3">
          <button @click="deleteId = null" class="flex-1 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Cancel</button>
          <button @click="doDelete" class="flex-1 py-2.5 bg-rose-500 text-white rounded-xl font-semibold text-sm hover:bg-rose-600 transition-all">Delete</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import draggable from 'vuedraggable'
import { useTaskStore } from '../stores/tasks'
import { getMemberAvatar } from '../composables/useMemberAvatar'
import TaskCard from '../components/TaskCard.vue'
import { PlusIcon, XIcon, TrashIcon, CheckIcon } from 'lucide-vue-next'

const taskStore = useTaskStore()

const columns = [
  { id: 'pending', title: 'To Do', color: '#94a3b8' },
  { id: 'in-progress', title: 'In Progress', color: '#3b82f6' },
  { id: 'completed', title: 'Done', color: '#10b981' },
]

const showModal = ref(false)
const editTarget = ref(null)
const deleteId = ref(null)

const blankForm = () => ({
  title: '', description: '', priority: 'medium', status: 'pending',
  projectId: null, dueDate: '', assigneeIds: [],
})
const form = reactive(blankForm())

const openCreate = (status = 'pending') => {
  editTarget.value = null
  Object.assign(form, blankForm())
  form.status = status
  showModal.value = true
}

const openEdit = (task) => {
  editTarget.value = task
  Object.assign(form, { ...task, assigneeIds: [...(task.assigneeIds || [])] })
  showModal.value = true
}

const closeModal = () => { showModal.value = false; editTarget.value = null }

const toggleAssignee = (id) => {
  const idx = form.assigneeIds.indexOf(id)
  if (idx === -1) form.assigneeIds.push(id)
  else form.assigneeIds.splice(idx, 1)
}

const submitTask = () => {
  const payload = { ...form, assigneeIds: [...form.assigneeIds] }
  if (editTarget.value) taskStore.editTask(editTarget.value.id, payload)
  else taskStore.addTask(payload)
  closeModal()
}

const confirmDelete = (id) => { deleteId.value = id }
const doDelete = () => { taskStore.deleteTask(deleteId.value); deleteId.value = null }
const handleMove = (evt, newStatus) => {
  if (evt.added) taskStore.updateTaskStatus(evt.added.element.id, newStatus)
}
</script>
