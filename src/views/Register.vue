<template>
  <div class="min-h-screen flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-950">
    <div class="max-w-md w-full space-y-8 animate-in fade-in zoom-in duration-500">
      <div class="text-center">
        <div class="mx-auto w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-xl shadow-primary-500/20">
          D
        </div>
        <h2 class="mt-6 text-3xl font-extrabold text-slate-900 dark:text-white">
          Join the community
        </h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Start managing your projects like a pro
        </p>
      </div>
      
      <div class="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800">
        <form class="space-y-4" @submit.prevent="handleRegister">
          <div>
            <label for="name" class="block text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
            <input 
              id="name" 
              type="text" 
              required 
              class="mt-1 block w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none text-sm"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label for="email" class="block text-sm font-medium text-slate-700 dark:text-slate-300">Email address</label>
            <input 
              id="email" 
              type="email" 
              required 
              class="mt-1 block w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none text-sm"
              placeholder="developer@example.com"
            />
          </div>

          <div>
            <label for="password" class="block text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
            <input 
              id="password" 
              type="password" 
              required 
              class="mt-1 block w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none text-sm"
              placeholder="••••••••"
            />
          </div>

          <div class="flex items-start py-2">
            <input id="terms" type="checkbox" required class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-slate-300 rounded mt-0.5" />
            <label for="terms" class="ml-2 block text-xs text-slate-600 dark:text-slate-400">
              I agree to the <a href="#" class="text-primary-600 font-medium">Terms of Service</a> and <a href="#" class="text-primary-600 font-medium">Privacy Policy</a>
            </label>
          </div>

          <div>
            <button 
              type="submit" 
              class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all shadow-lg shadow-primary-500/25"
            >
              Create Account
            </button>
          </div>
        </form>

        <div class="mt-6 text-center">
          <p class="text-sm text-slate-600 dark:text-slate-400">
            Already have an account? 
            <router-link to="/login" class="font-bold text-primary-600 hover:text-primary-500">Sign in</router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

const handleRegister = () => {
  // Simple redirect for demo
  router.push('/login')
}
</script>
