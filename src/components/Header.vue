<template>
  <header class="h-16 px-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between sticky top-0 z-30">
    <div class="flex items-center gap-4">
      <button 
        @click="$emit('toggle-sidebar')" 
        class="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
      >
        <MenuIcon class="w-6 h-6" />
      </button>
      
      <!-- Search -->
      <div class="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg w-64 lg:w-96 border border-transparent focus-within:border-primary-400 transition-all">
        <SearchIcon class="w-4 h-4 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search tasks, projects..." 
          class="bg-transparent border-none outline-none text-sm w-full"
        />
      </div>
    </div>

    <div class="flex items-center gap-3">
      <!-- Dark Mode Toggle -->
      <button 
        @click="toggleDark" 
        class="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors"
        title="Toggle Dark Mode"
      >
        <SunIcon v-if="isDark" class="w-5 h-5" />
        <MoonIcon v-else class="w-5 h-5" />
      </button>

      <!-- Notifications -->
      <button class="relative p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400">
        <BellIcon class="w-5 h-5" />
        <span class="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
      </button>

      <div class="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2"></div>

      <!-- User Info -->
      <div class="flex items-center gap-2">
        <div class="text-right hidden sm:block">
          <p class="text-xs font-semibold">{{ authStore.user?.name || 'Developer' }}</p>
          <p class="text-[10px] text-slate-500 capitalize">{{ authStore.user?.role || 'Pro Plan' }}</p>
        </div>
        <img 
          :src="authStore.user?.avatar" 
          class="w-8 h-8 rounded-full cursor-pointer hover:ring-2 ring-primary-400 transition-all"
        />
      </div>
    </div>
  </header>
</template>

<script setup>
import { 
  MenuIcon, 
  SearchIcon, 
  BellIcon, 
  MoonIcon, 
  SunIcon 
} from 'lucide-vue-next'
import { useDark, useToggle } from '@vueuse/core'
import { useAuthStore } from '../stores/auth'

const isDark = useDark()
const toggleDark = useToggle(isDark)
const authStore = useAuthStore()
</script>
