<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold">Projects</h1>
        <p class="text-slate-500 dark:text-slate-400">Manage and track your development projects.</p>
      </div>
      <button @click="showModal = true" class="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/25">
        <PlusIcon class="w-4 h-4" />
        <span>New Project</span>
      </button>
    </div>

    <!-- Filters -->
    <div class="flex flex-wrap items-center gap-4 py-2">
      <div class="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
        <FilterIcon class="w-4 h-4 text-slate-400" />
        <span class="text-sm font-medium">All Status</span>
      </div>
      <div class="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
        <LayoutGridIcon class="w-4 h-4 text-slate-400" />
        <span class="text-sm font-medium">Grid View</span>
      </div>
    </div>

    <!-- Projects Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <ProjectCard 
        v-for="project in taskStore.projects" 
        :key="project.id" 
        :project="project" 
      />
    </div>

    <!-- Simple Modal for New Project -->
    <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div class="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-8 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-200">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-xl font-bold">Create New Project</h3>
          <button @click="showModal = false" class="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
            <XIcon class="w-5 h-5" />
          </button>
        </div>
        
        <form @submit.prevent="createProject" class="space-y-4">
          <div>
            <label class="text-sm font-medium text-slate-700 dark:text-slate-300">Project Name</label>
            <input 
              v-model="newProject.name"
              type="text" 
              required
              class="mt-1 block w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              placeholder="e.g. Mobile App Redesign"
            />
          </div>
          <div>
            <label class="text-sm font-medium text-slate-700 dark:text-slate-300">Brand Color</label>
            <div class="flex gap-3 mt-2">
              <button 
                v-for="color in colors" 
                :key="color"
                type="button"
                @click="newProject.color = color"
                class="w-8 h-8 rounded-full border-2 transition-transform hover:scale-110"
                :class="newProject.color === color ? 'border-slate-400 dark:border-slate-200 scale-110' : 'border-transparent'"
                :style="{ backgroundColor: color }"
              ></button>
            </div>
          </div>
          <button 
            type="submit"
            class="w-full mt-4 py-3 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/25"
          >
            Create Project
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useTaskStore } from '../stores/tasks'
import ProjectCard from '../components/ProjectCard.vue'
import { PlusIcon, FilterIcon, LayoutGridIcon, XIcon } from 'lucide-vue-next'

const taskStore = useTaskStore()
const showModal = ref(false)

const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']

const newProject = reactive({
  name: '',
  color: '#3b82f6'
})

const createProject = () => {
  taskStore.addProject({ ...newProject })
  showModal.value = false
  newProject.name = ''
  newProject.color = '#3b82f6'
}
</script>
