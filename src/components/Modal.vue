<template>
  <Teleport to="body">
    <Transition 
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="show" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
        <Transition 
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="opacity-0 translate-y-4 scale-95"
          enter-to-class="opacity-100 translate-y-0 scale-100"
          leave-active-class="transition duration-200 ease-in"
          leave-from-class="opacity-100 translate-y-0 scale-100"
          leave-to-class="opacity-0 translate-y-4 scale-95"
        >
          <div 
            v-if="show"
            class="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800"
            @click.stop
          >
            <div class="px-8 pt-8 pb-4 flex justify-between items-center">
              <h3 class="text-xl font-bold text-slate-900 dark:text-white">{{ title }}</h3>
              <button @click="$emit('close')" class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">
                <XIcon class="w-5 h-5" />
              </button>
            </div>
            
            <div class="px-8 pb-8">
              <slot></slot>
            </div>

            <div v-if="$slots.footer" class="px-8 py-4 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
              <slot name="footer"></slot>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { XIcon } from 'lucide-vue-next'
import { onMounted, onUnmounted } from 'vue'

defineProps({
  show: Boolean,
  title: String
})

defineEmits(['close'])

// Close on escape
const handleEsc = (e) => {
  if (e.key === 'Escape') emit('close')
}

onMounted(() => window.addEventListener('keydown', handleEsc))
onUnmounted(() => window.removeEventListener('keydown', handleEsc))
</script>
