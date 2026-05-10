<template>
  <div class="p-6">
    <div class="bg-white dark:bg-slate-900 rounded-2xl p-4 md:p-6 shadow-sm border border-slate-200 dark:border-slate-800 card-hover">
      <div class="flex items-center gap-4">
        <div 
          class="p-3 rounded-xl"
          :class="colorClasses"
        >
          <component :is="icon" class="w-6 h-6" />
        </div>
        <div>
          <p class="text-sm text-slate-500 dark:text-slate-400 font-medium">{{ title }}</p>
          <h3 class="text-2xl font-bold mt-1">{{ value }}</h3>
          <p v-if="trend" class="text-xs mt-1" :class="trend > 0 ? 'text-emerald-500' : 'text-rose-500'">
            {{ trend > 0 ? '+' : '' }}{{ trend }}% <span class="text-slate-400">vs last month</span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: String,
  value: [String, Number],
  icon: [Object, Function],
  color: {
    type: String,
    default: 'blue'
  },
  trend: Number
})

const colorClasses = computed(() => {
  const colors = {
    blue: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
    emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400',
    amber: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400',
    rose: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400',
    indigo: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400',
  }
  return colors[props.color] || colors.blue
})
</script>
