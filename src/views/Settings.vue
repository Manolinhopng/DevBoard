<template>
  <div class="space-y-8">
    <div>
      <h1 class="text-3xl font-bold">Settings</h1>
      <p class="text-slate-500 dark:text-slate-400">Manage your workspace preferences and team.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Left Column -->
      <div class="lg:col-span-2 space-y-6">

        <!-- Profile -->
        <section class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <h2 class="text-lg font-bold mb-6 flex items-center gap-2"><UserIcon class="w-5 h-5 text-primary-500" /> My Profile</h2>
          <div class="flex items-center gap-4 mb-6">
            <img :src="authStore.user?.avatar" class="w-16 h-16 rounded-2xl border-2 border-white dark:border-slate-800 shadow-lg" />
            <div>
              <p class="font-bold text-lg">{{ authStore.user?.name }}</p>
              <p class="text-sm text-slate-500">{{ authStore.user?.email }}</p>
            </div>
          </div>
          <div class="space-y-4">
            <div>
              <label class="text-sm font-medium">Display Name</label>
              <input v-model="profile.name" type="text" :placeholder="authStore.user?.name"
                class="mt-1 w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
            </div>
            <div>
              <label class="text-sm font-medium">Email</label>
              <input v-model="profile.email" type="email" :placeholder="authStore.user?.email"
                class="mt-1 w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
            </div>
            <button @click="saveProfile" class="px-5 py-2.5 bg-primary-600 text-white rounded-xl font-semibold text-sm hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/25">
              Save Profile
            </button>
          </div>
        </section>

        <!-- Team Members -->
        <section class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-lg font-bold flex items-center gap-2"><UsersIcon class="w-5 h-5 text-primary-500" /> Team Members</h2>
            <button @click="openMemberCreate" class="flex items-center gap-2 px-3 py-1.5 bg-primary-600 text-white rounded-lg font-semibold text-sm hover:bg-primary-700 transition-all">
              <PlusIcon class="w-4 h-4" /> Add Member
            </button>
          </div>
          <div class="space-y-3">
            <div v-for="member in taskStore.members" :key="member.id"
              class="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold text-sm">
                  {{ member.name.charAt(0) }}
                </div>
                <div>
                  <p class="text-sm font-semibold">{{ member.name }}</p>
                  <p class="text-xs text-slate-500">{{ member.email }} · {{ member.role }}</p>
                </div>
              </div>
              <div class="flex gap-1">
                <button @click="openMemberEdit(member)" class="p-2 text-slate-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors">
                  <PencilIcon class="w-4 h-4" />
                </button>
                <button @click="deleteMember(member.id)" class="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-colors">
                  <TrashIcon class="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- Notifications -->
        <section class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <h2 class="text-lg font-bold mb-6 flex items-center gap-2"><BellIcon class="w-5 h-5 text-primary-500" /> Notifications</h2>
          <div class="space-y-4">
            <div v-for="n in notifications" :key="n.key" class="flex items-center justify-between">
              <div>
                <p class="text-sm font-semibold">{{ n.label }}</p>
                <p class="text-xs text-slate-500">{{ n.description }}</p>
              </div>
              <button @click="n.enabled = !n.enabled"
                class="relative w-11 h-6 rounded-full transition-colors duration-200"
                :class="n.enabled ? 'bg-primary-600' : 'bg-slate-300 dark:bg-slate-700'">
                <span class="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200"
                  :class="n.enabled ? 'translate-x-5' : 'translate-x-0.5'"></span>
              </button>
            </div>
          </div>
        </section>
      </div>

      <!-- Right Column -->
      <div class="space-y-6">
        <!-- Appearance -->
        <section class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <h2 class="text-lg font-bold mb-6 flex items-center gap-2"><SunIcon class="w-5 h-5 text-primary-500" /> Appearance</h2>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-semibold">Dark Mode</p>
              <p class="text-xs text-slate-500">Toggle the color scheme</p>
            </div>
            <button @click="toggleDark()"
              class="relative w-11 h-6 rounded-full transition-colors duration-200"
              :class="isDark ? 'bg-primary-600' : 'bg-slate-300 dark:bg-slate-700'">
              <span class="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200"
                :class="isDark ? 'translate-x-5' : 'translate-x-0.5'"></span>
            </button>
          </div>
        </section>

        <!-- Data Management -->
        <section class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <h2 class="text-lg font-bold mb-6 flex items-center gap-2"><DatabaseIcon class="w-5 h-5 text-primary-500" /> Data</h2>
          <div class="space-y-3">
            <button @click="taskStore.exportData()" class="w-full flex items-center gap-3 px-4 py-3 bg-slate-50 dark:bg-slate-800 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-slate-700 dark:text-slate-300 hover:text-primary-600 rounded-xl transition-colors text-sm font-medium">
              <DownloadIcon class="w-4 h-4" /> Download Full Report
            </button>
            <button @click="showClearConfirm = true" class="w-full flex items-center gap-3 px-4 py-3 bg-slate-50 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-900/20 text-slate-700 dark:text-slate-300 hover:text-rose-500 rounded-xl transition-colors text-sm font-medium">
              <TrashIcon class="w-4 h-4" /> Clear All Data
            </button>
          </div>
        </section>

        <!-- Stats -->
        <section class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <h2 class="text-lg font-bold mb-4 flex items-center gap-2"><BarChartIcon class="w-5 h-5 text-primary-500" /> Quick Stats</h2>
          <div class="space-y-3">
            <div class="flex justify-between text-sm">
              <span class="text-slate-500">Total Tasks</span><span class="font-bold">{{ taskStore.tasks.length }}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-slate-500">Completed</span><span class="font-bold text-emerald-500">{{ taskStore.completedCount }}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-slate-500">Projects</span><span class="font-bold">{{ taskStore.projects.length }}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-slate-500">Team Members</span><span class="font-bold">{{ taskStore.members.length }}</span>
            </div>
          </div>
        </section>
      </div>
    </div>

    <!-- Member Modal -->
    <div v-if="showMemberModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div class="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-8 shadow-2xl border border-slate-200 dark:border-slate-800">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-xl font-bold">{{ memberEditTarget ? 'Edit Member' : 'Add Member' }}</h3>
          <button @click="showMemberModal = false" class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"><XIcon class="w-5 h-5" /></button>
        </div>
        <form @submit.prevent="submitMember" class="space-y-4">
          <div>
            <label class="text-sm font-medium">Name *</label>
            <input v-model="memberForm.name" required type="text" placeholder="Full name"
              class="mt-1 w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
          </div>
          <div>
            <label class="text-sm font-medium">Email</label>
            <input v-model="memberForm.email" type="email" placeholder="email@company.com"
              class="mt-1 w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
          </div>
          <div>
            <label class="text-sm font-medium">Role</label>
            <input v-model="memberForm.role" type="text" placeholder="e.g. Frontend Developer"
              class="mt-1 w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
          </div>
          <div class="flex gap-3 pt-2">
            <button type="button" @click="showMemberModal = false" class="flex-1 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Cancel</button>
            <button type="submit" class="flex-1 py-2.5 bg-primary-600 text-white rounded-xl font-semibold text-sm hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/25">
              {{ memberEditTarget ? 'Save Changes' : 'Add Member' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Clear Confirm -->
    <div v-if="showClearConfirm" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div class="bg-white dark:bg-slate-900 w-full max-w-sm rounded-3xl p-8 shadow-2xl border border-slate-200 dark:border-slate-800 text-center">
        <div class="w-14 h-14 bg-rose-100 dark:bg-rose-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <TrashIcon class="w-7 h-7 text-rose-500" />
        </div>
        <h3 class="text-lg font-bold mb-2">Clear All Data?</h3>
        <p class="text-slate-500 text-sm mb-6">Tasks and projects will be reset. This cannot be undone.</p>
        <div class="flex gap-3">
          <button @click="showClearConfirm = false" class="flex-1 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Cancel</button>
          <button @click="doClear" class="flex-1 py-2.5 bg-rose-500 text-white rounded-xl font-semibold text-sm hover:bg-rose-600 transition-all">Clear</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useDark, useToggle } from '@vueuse/core'
import { useAuthStore } from '../stores/auth'
import { useTaskStore } from '../stores/tasks'
import {
  UserIcon, UsersIcon, BellIcon, SunIcon, DatabaseIcon,
  DownloadIcon, TrashIcon, PlusIcon, PencilIcon, XIcon, BarChartIcon
} from 'lucide-vue-next'

const authStore = useAuthStore()
const taskStore = useTaskStore()
const isDark = useDark()
const toggleDark = useToggle(isDark)

const profile = reactive({ name: '', email: '' })
const saveProfile = () => {
  if (authStore.user) {
    if (profile.name) authStore.user.name = profile.name
    if (profile.email) authStore.user.email = profile.email
    localStorage.setItem('user', JSON.stringify(authStore.user))
  }
  profile.name = ''
  profile.email = ''
}

const notifications = reactive([
  { key: 'task_due', label: 'Task Due Reminders', description: 'Get notified before tasks are due.', enabled: true },
  { key: 'project_update', label: 'Project Updates', description: 'When a project progresses.', enabled: true },
  { key: 'team_activity', label: 'Team Activity', description: 'When team members update tasks.', enabled: false },
  { key: 'weekly_report', label: 'Weekly Report', description: 'Summary every Monday morning.', enabled: true },
])

// Members
const showMemberModal = ref(false)
const memberEditTarget = ref(null)
const memberForm = reactive({ name: '', email: '', role: '' })

const openMemberCreate = () => {
  memberEditTarget.value = null
  Object.assign(memberForm, { name: '', email: '', role: '' })
  showMemberModal.value = true
}
const openMemberEdit = (m) => {
  memberEditTarget.value = m
  Object.assign(memberForm, { name: m.name, email: m.email, role: m.role })
  showMemberModal.value = true
}
const submitMember = () => {
  if (memberEditTarget.value) {
    taskStore.editMember(memberEditTarget.value.id, { ...memberForm })
  } else {
    taskStore.addMember({ ...memberForm })
  }
  showMemberModal.value = false
}
const deleteMember = (id) => taskStore.deleteMember(id)

// Clear
const showClearConfirm = ref(false)
const doClear = () => { taskStore.clearAllData(); showClearConfirm.value = false }
</script>
