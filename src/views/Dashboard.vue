<template>
  <div class="space-y-8">
    <!-- Welcome Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold">Welcome back, {{ authStore.user?.name?.split(' ')[0] }}! 👋</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-1">Here's what's happening with your projects today.</p>
      </div>
      <div class="flex items-center gap-3">
        <button @click="taskStore.exportData()" class="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors flex items-center gap-2">
          <DownloadIcon class="w-4 h-4" /> Download Report
        </button>
        <button @click="showProjectModal = true" class="px-4 py-2 bg-primary-600 text-white rounded-xl text-sm font-semibold hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/25 flex items-center gap-2">
          <PlusIcon class="w-4 h-4" /> New Project
        </button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
      <StatsCard title="Total Tasks" :value="taskStore.tasks.length" :icon="CheckCircleIcon" color="blue" :trend="12" />
      <StatsCard title="Active Projects" :value="taskStore.projects.length" :icon="FolderIcon" color="indigo" :trend="5" />
      <StatsCard title="Completion Rate" :value="`${taskStore.completionRate}%`" :icon="TrophyIcon" color="emerald" :trend="8" />
      <StatsCard title="Team Members" :value="taskStore.members.length" :icon="UsersIcon" color="amber" />
    </div>

    <!-- Content -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Projects -->
      <div class="lg:col-span-2 space-y-6">
        <div class="flex items-center justify-between">
          <h2 class="text-xl font-bold">Active Projects</h2>
          <router-link to="/projects" class="text-sm text-primary-600 font-semibold hover:underline">View All</router-link>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ProjectCard
            v-for="project in taskStore.projects.slice(0, 4)"
            :key="project.id"
            :project="project"
            @edit="openProjectEdit"
            @delete="taskStore.deleteProject($event)"
          />
        </div>
      </div>

      <!-- Team Members -->
      <div class="space-y-6">
        <div class="flex items-center justify-between">
          <h2 class="text-xl font-bold">Team Members</h2>
          <router-link to="/settings" class="text-sm text-primary-600 font-semibold hover:underline">Manage</router-link>
        </div>
        <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <div class="space-y-4">
            <div v-for="member in taskStore.members" :key="member.id" class="flex items-center justify-between group">
              <div class="flex items-center gap-3">
                <img
                  :src="getMemberAvatar(member)"
                  :title="member.name"
                  class="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 shadow-sm"
                />
                <div>
                  <p class="text-sm font-semibold">{{ member.name }}</p>
                  <p class="text-xs text-slate-500">{{ member.role }}</p>
                </div>
              </div>
              <div class="w-2 h-2 rounded-full bg-emerald-500"></div>
            </div>
          </div>
          <router-link to="/settings" class="block text-center mt-6 py-2 text-sm font-semibold text-slate-500 hover:text-primary-600 transition-colors border-t border-slate-100 dark:border-slate-800 pt-4">
            Manage Team →
          </router-link>
        </div>
      </div>
    </div>

    <!-- New Project Modal -->
    <div v-if="showProjectModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div class="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-8 shadow-2xl border border-slate-200 dark:border-slate-800">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-xl font-bold">{{ projectEditTarget ? 'Edit Project' : 'New Project' }}</h3>
          <button @click="closeProjectModal" class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"><XIcon class="w-5 h-5" /></button>
        </div>
        <form @submit.prevent="submitProject" class="space-y-4">
          <div>
            <label class="text-sm font-medium">Name *</label>
            <input v-model="projectForm.name" required type="text" placeholder="Project name..."
              class="mt-1 w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
          </div>
          <div>
            <label class="text-sm font-medium">Description</label>
            <textarea v-model="projectForm.description" rows="2"
              class="mt-1 w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm resize-none"></textarea>
          </div>
          <div>
            <label class="text-sm font-medium">Progress (%)</label>
            <input v-model.number="projectForm.progress" type="number" min="0" max="100"
              class="mt-1 w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
          </div>
          <div>
            <label class="text-sm font-medium">Color</label>
            <div class="flex gap-3 mt-2 flex-wrap">
              <button v-for="c in COLORS" :key="c" type="button" @click="projectForm.color = c"
                class="w-8 h-8 rounded-full border-2 transition-transform hover:scale-110"
                :class="projectForm.color === c ? 'border-slate-400 dark:border-white scale-110' : 'border-transparent'"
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
                  :class="projectForm.memberIds.includes(m.id)
                    ? 'border-primary-500 ring-2 ring-primary-400/40 opacity-100'
                    : 'border-slate-200 dark:border-slate-700 opacity-50'"
                />
                <span v-if="projectForm.memberIds.includes(m.id)"
                  class="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-primary-500 rounded-full flex items-center justify-center">
                  <CheckIcon class="w-2.5 h-2.5 text-white" />
                </span>
              </button>
            </div>
            <p v-if="projectForm.memberIds.length" class="mt-2 text-xs text-slate-500">
              {{ projectForm.memberIds.map(id => taskStore.members.find(m => m.id === id)?.name).filter(Boolean).join(', ') }}
            </p>
          </div>
          <div class="flex gap-3 pt-2">
            <button type="button" @click="closeProjectModal" class="flex-1 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Cancel</button>
            <button type="submit" class="flex-1 py-2.5 bg-primary-600 text-white rounded-xl font-semibold text-sm hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/25">
              {{ projectEditTarget ? 'Save Changes' : 'Create' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useTaskStore } from '../stores/tasks'
import { getMemberAvatar } from '../composables/useMemberAvatar'
import StatsCard from '../components/StatsCard.vue'
import ProjectCard from '../components/ProjectCard.vue'
import { CheckCircleIcon, FolderIcon, TrophyIcon, UsersIcon, DownloadIcon, PlusIcon, XIcon, CheckIcon } from 'lucide-vue-next'

const authStore = useAuthStore()
const taskStore = useTaskStore()

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316']

// Project modal
const showProjectModal = ref(false)
const projectEditTarget = ref(null)
const blankForm = () => ({ name: '', description: '', color: '#3b82f6', progress: 0, memberIds: [] })
const projectForm = reactive(blankForm())

const openProjectEdit = (p) => {
  projectEditTarget.value = p
  Object.assign(projectForm, { ...p, memberIds: [...(p.memberIds || [])] })
  showProjectModal.value = true
}
const closeProjectModal = () => { showProjectModal.value = false; projectEditTarget.value = null }
const submitProject = () => {
  const payload = { ...projectForm, memberIds: [...projectForm.memberIds] }
  if (projectEditTarget.value) {
    taskStore.editProject(projectEditTarget.value.id, payload)
  } else {
    taskStore.addProject(payload)
  }
  closeProjectModal()
}

const toggleMember = (id) => {
  const idx = projectForm.memberIds.indexOf(id)
  if (idx === -1) projectForm.memberIds.push(id)
  else projectForm.memberIds.splice(idx, 1)
}

onMounted(() => { taskStore.fetchTasks() })
</script>
