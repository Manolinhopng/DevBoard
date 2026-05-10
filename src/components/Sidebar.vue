<template>
  <aside 
    :class="[
      'fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-transform duration-300 lg:static lg:translate-x-0',
      isOpen ? 'translate-x-0' : '-translate-x-full'
    ]"
  >
    <div class="flex flex-col h-full">
      <!-- Logo -->
      <div class="flex items-center justify-between h-16 px-6 border-b border-slate-200 dark:border-slate-800">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">
            D
          </div>
          <span class="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-blue-400">
            DevBoard
          </span>
        </div>
        <button @click="$emit('toggle')" class="lg:hidden p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800">
          <XIcon class="w-5 h-5" />
        </button>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        <router-link 
          v-for="item in menuItems" 
          :key="item.path"
          :to="item.path"
          class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group"
          :class="[
            $route.path === item.path 
              ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400' 
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          ]"
        >
          <component :is="item.icon" class="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
          <span class="font-medium">{{ item.name }}</span>
        </router-link>
      </nav>

      <!-- User Profile (Bottom) -->
      <div class="p-4 border-t border-slate-200 dark:border-slate-800">
        <div class="flex items-center gap-3 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50">
          <img 
            :src="authStore.user?.avatar || 'https://ui-avatars.com/api/?name=User'" 
            class="w-10 h-10 rounded-full border-2 border-white dark:border-slate-700 shadow-sm"
          />
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold truncate">{{ authStore.user?.name || 'Guest' }}</p>
            <p class="text-xs text-slate-500 truncate">{{ authStore.user?.email || 'guest@example.com' }}</p>
          </div>
          <button @click="handleLogout" class="p-1 text-slate-400 hover:text-red-500 transition-colors">
            <LogOutIcon class="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { 
  LayoutDashboardIcon, 
  TrelloIcon, 
  FolderKanbanIcon, 
  SettingsIcon, 
  XIcon,
  LogOutIcon,
  CheckSquareIcon
} from 'lucide-vue-next'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

defineProps({
  isOpen: Boolean
})

const authStore = useAuthStore()
const router = useRouter()

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboardIcon },
  { name: 'Kanban', path: '/kanban', icon: CheckSquareIcon },
  { name: 'Projects', path: '/projects', icon: FolderKanbanIcon },
  { name: 'Settings', path: '/settings', icon: SettingsIcon },
]

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>
