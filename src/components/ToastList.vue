<template>
  <div class="fixed bottom-6 right-6 z-[200] flex flex-col gap-3">
    <TransitionGroup 
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="translate-x-full opacity-0"
      enter-to-class="translate-x-0 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="translate-x-0 opacity-100"
      leave-to-class="translate-x-full opacity-0"
    >
      <div 
        v-for="toast in notifications" 
        :key="toast.id"
        class="min-w-[300px] bg-white dark:bg-slate-900 shadow-2xl rounded-2xl border border-slate-200 dark:border-slate-800 p-4 flex items-center gap-3"
      >
        <div 
          class="w-10 h-10 rounded-xl flex items-center justify-center text-white"
          :class="toast.type === 'success' ? 'bg-emerald-500' : 'bg-rose-500'"
        >
          <CheckIcon v-if="toast.type === 'success'" class="w-5 h-5" />
          <XIcon v-else class="w-5 h-5" />
        </div>
        <div class="flex-1">
          <p class="text-sm font-bold">{{ toast.type === 'success' ? 'Success' : 'Error' }}</p>
          <p class="text-xs text-slate-500">{{ toast.message }}</p>
        </div>
        <button @click="remove(toast.id)" class="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
          <XIcon class="w-4 h-4 text-slate-400" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup>
import { CheckIcon, XIcon } from 'lucide-vue-next'
import { useNotifications } from '../composables/useNotifications'

const { notifications, remove } = useNotifications()
</script>
