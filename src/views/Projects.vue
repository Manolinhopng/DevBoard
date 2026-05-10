<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold">Projects</h1>
        <p class="text-slate-500 dark:text-slate-400">Manage and track your development projects.</p>
      </div>
      <button @click="openCreate" class="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/25">
        <PlusIcon class="w-4 h-4" /><span>New Project</span>
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <ProjectCard
        v-for="project in taskStore.projects"
        :key="project.id"
        :project="project"
        @edit="openEdit"
        @delete="confirmDelete"
      />
    </div>

    <!-- Project Modal -->
    <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div class="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-8 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-xl font-bold">{{ editTarget ? 'Edit Project' : 'New Project' }}</h3>
          <button @click="closeModal" class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"><XIcon class="w-5 h-5" /></button>
        </div>
        <form @submit.prevent="submitProject" class="space-y-4">
          <div>
            <label class="text-sm font-medium">Name *</label>
            <input v-model="form.name" required type="text" placeholder="Project name..."
              class="mt-1 w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
          </div>
          <div>
            <label class="text-sm font-medium">Description</label>
            <textarea v-model="form.description" rows="2"
              class="mt-1 w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm resize-none"></textarea>
          </div>
          <div>
            <label class="text-sm font-medium">Progress (%) — auto-calculated when tasks exist</label>
            <input v-model.number="form.progress" type="number" min="0" max="100"
              class="mt-1 w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
          </div>
          <div>
            <label class="text-sm font-medium">Color</label>
            <div class="flex gap-3 mt-2 flex-wrap">
              <button v-for="c in COLORS" :key="c" type="button" @click="form.color = c"
                class="w-8 h-8 rounded-full border-2 transition-transform hover:scale-110"
                :class="form.color === c ? 'border-slate-400 dark:border-white scale-110' : 'border-transparent'"
                :style="{ backgroundColor: c }">
              </button>
            </div>
          </div>

          <!-- Member Assignment -->
          <div>
            <label class="text-sm font-medium block mb-2">Team Members</label>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="m in taskStore.members"
                :key="m.id"
                type="button"
                @click="toggleMember(m.id)"
                :title="m.name + ' — ' + m.role"
                class="relative flex-shrink-0 transition-transform hover:scale-105"
              >
                <img
                  :src="getMemberAvatar(m)"
                  class="w-10 h-10 rounded-full border-2 transition-all duration-200"
                  :class="form.memberIds.includes(m.id)
                    ? 'border-primary-500 ring-2 ring-primary-400/40 opacity-100'
                    : 'border-slate-200 dark:border-slate-700 opacity-50'"
                />
                <span v-if="form.memberIds.includes(m.id)"
                  class="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-primary-500 rounded-full flex items-center justify-center">
                  <CheckIcon class="w-2.5 h-2.5 text-white" />
                </span>
              </button>
            </div>
            <p v-if="form.memberIds.length" class="mt-2 text-xs text-slate-500">
              {{ form.memberIds.map(id => taskStore.members.find(m => m.id === id)?.name).filter(Boolean).join(', ') }}
            </p>
          </div>

          <div class="flex gap-3 pt-2">
            <button type="button" @click="closeModal" class="flex-1 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Cancel</button>
            <button type="submit" class="flex-1 py-2.5 bg-primary-600 text-white rounded-xl font-semibold text-sm hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/25">
              {{ editTarget ? 'Save Changes' : 'Create Project' }}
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
        <h3 class="text-lg font-bold mb-2">Delete Project?</h3>
        <p class="text-slate-500 text-sm mb-6">All tasks assigned to this project will also be removed.</p>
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
import { useTaskStore } from '../stores/tasks'
import { getMemberAvatar } from '../composables/useMemberAvatar'
import ProjectCard from '../components/ProjectCard.vue'
import { PlusIcon, XIcon, TrashIcon, CheckIcon } from 'lucide-vue-next'

const taskStore = useTaskStore()
const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316']

const showModal = ref(false)
const editTarget = ref(null)
const deleteId = ref(null)

const blankForm = () => ({ name: '', description: '', color: '#3b82f6', progress: 0, memberIds: [] })
const form = reactive(blankForm())

const openCreate = () => { editTarget.value = null; Object.assign(form, blankForm()); showModal.value = true }
const openEdit = (project) => {
  editTarget.value = project
  Object.assign(form, { ...project, memberIds: [...(project.memberIds || [])] })
  showModal.value = true
}
const closeModal = () => { showModal.value = false; editTarget.value = null }

const toggleMember = (id) => {
  const idx = form.memberIds.indexOf(id)
  if (idx === -1) form.memberIds.push(id)
  else form.memberIds.splice(idx, 1)
}

const submitProject = () => {
  const payload = { ...form, memberIds: [...form.memberIds] }
  if (editTarget.value) taskStore.editProject(editTarget.value.id, payload)
  else taskStore.addProject(payload)
  closeModal()
}

const confirmDelete = (id) => { deleteId.value = id }
const doDelete = () => { taskStore.deleteProject(deleteId.value); deleteId.value = null }
</script>
