import { defineStore } from 'pinia'
import axios from 'axios'

export const useTaskStore = defineStore('tasks', {
  state: () => ({
    tasks: [],
    projects: [
      { id: 1, name: 'DevBoard Web', progress: 65, color: '#3b82f6' },
      { id: 2, name: 'Mobile App', progress: 30, color: '#10b981' },
      { id: 3, name: 'API Refactor', progress: 90, color: '#f59e0b' }
    ],
    loading: false,
    error: null
  }),
  
  actions: {
    async fetchTasks() {
      this.loading = true
      try {
        // Using JSONPlaceholder as a mock REST API
        const response = await axios.get('https://jsonplaceholder.typicode.com/todos?_limit=10')
        
        // Map mock data to our task structure
        this.tasks = response.data.map(todo => ({
          id: todo.id,
          title: todo.title,
          description: 'Refactor core modules and improve performance.',
          status: todo.completed ? 'completed' : (todo.id % 2 === 0 ? 'in-progress' : 'pending'),
          projectId: (todo.id % 3) + 1,
          priority: todo.id % 3 === 0 ? 'high' : (todo.id % 2 === 0 ? 'medium' : 'low'),
          dueDate: new Date(Date.now() + todo.id * 86400000).toISOString().split('T')[0]
        }))
      } catch (err) {
        this.error = 'Failed to fetch tasks'
      } finally {
        this.loading = false
      }
    },
    
    addTask(task) {
      const newTask = {
        ...task,
        id: Date.now(),
        status: 'pending'
      }
      this.tasks.unshift(newTask)
    },
    
    updateTaskStatus(taskId, status) {
      const task = this.tasks.find(t => t.id === taskId)
      if (task) {
        task.status = status
      }
    },
    
    deleteTask(taskId) {
      this.tasks = this.tasks.filter(t => t.id !== taskId)
    },
    
    addProject(project) {
      this.projects.push({
        ...project,
        id: Date.now(),
        progress: 0
      })
    }
  }
})
