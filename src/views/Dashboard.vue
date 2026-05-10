<template>
  <div class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <!-- Welcome Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold">Welcome back, {{ authStore.user?.name.split(' ')[0] }}! 👋</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-1">Here's what's happening with your projects today.</p>
      </div>
      <div class="flex items-center gap-3">
        <button class="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">
          Download Report
        </button>
        <button class="px-4 py-2 bg-primary-600 text-white rounded-xl text-sm font-semibold hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/25">
          + New Project
        </button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
      <StatsCard 
        title="Total Tasks" 
        :value="taskStore.tasks.length" 
        :icon="CheckCircleIcon" 
        color="blue" 
        :trend="12"
      />
      <StatsCard 
        title="Active Projects" 
        :value="taskStore.projects.length" 
        :icon="FolderIcon" 
        color="indigo" 
        :trend="5"
      />
      <StatsCard 
        title="Completed" 
        value="84%" 
        :icon="TrophyIcon" 
        color="emerald" 
        :trend="8"
      />
      <StatsCard 
        title="GraphQL Queries" 
        :value="gqlData?.users?.length || 0" 
        :icon="ZapIcon" 
        color="amber" 
      />
    </div>

    <!-- Content Sections -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Projects Section -->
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
          />
        </div>
      </div>

      <!-- Recent Activity / GraphQL Demo -->
      <div class="space-y-6">
        <h2 class="text-xl font-bold">Team Members (GQL)</h2>
        <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <div v-if="loading" class="space-y-4 animate-pulse">
            <div v-for="i in 5" :key="i" class="flex items-center gap-3">
              <div class="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
              <div class="flex-1 space-y-2">
                <div class="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/2"></div>
                <div class="h-2 bg-slate-200 dark:bg-slate-800 rounded w-1/3"></div>
              </div>
            </div>
          </div>
          <div v-else class="space-y-6">
            <div v-for="user in gqlData?.users?.slice(0, 5)" :key="user.id" class="flex items-center justify-between group">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 font-bold">
                  {{ user.name.charAt(0) }}
                </div>
                <div>
                  <p class="text-sm font-semibold">{{ user.name }}</p>
                  <p class="text-xs text-slate-500">{{ user.email }}</p>
                </div>
              </div>
              <div class="w-2 h-2 rounded-full bg-emerald-500"></div>
            </div>
          </div>
          <button class="w-full mt-6 py-2 text-sm font-semibold text-slate-500 hover:text-primary-600 transition-colors border-t border-slate-100 dark:border-slate-800 pt-4">
            Manage Team
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useTaskStore } from '../stores/tasks'
import StatsCard from '../components/StatsCard.vue'
import ProjectCard from '../components/ProjectCard.vue'
import { 
  CheckCircleIcon, 
  FolderIcon, 
  TrophyIcon, 
  ZapIcon,
  PlusIcon
} from 'lucide-vue-next'
import { useQuery } from '@vue/apollo-composable'
import gql from 'graphql-tag'

const authStore = useAuthStore()
const taskStore = useTaskStore()

// GraphQL Query
const USERS_QUERY = gql`
  query getUsers {
    users {
      data {
        id
        name
        email
      }
    }
  }
`

const { result: gqlResult, loading } = useQuery(USERS_QUERY)
const gqlData = computed(() => {
  if (gqlResult.value) {
    return {
      users: gqlResult.value.users.data
    }
  }
  return null
})

import { computed } from 'vue'

onMounted(() => {
  taskStore.fetchTasks()
})
</script>
