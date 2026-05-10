import { defineStore } from 'pinia'
import axios from 'axios'

const KEYS = {
  TASKS: 'devboard_tasks',
  PROJECTS: 'devboard_projects',
  MEMBERS: 'devboard_members',
}

const load = (key, fallback) => {
  try {
    const s = localStorage.getItem(key)
    return s ? JSON.parse(s) : fallback
  } catch { return fallback }
}

const DEFAULT_PROJECTS = [
  { id: 1, name: 'DevBoard Web', progress: 65, color: '#3b82f6', description: 'Main web application platform', memberIds: [1, 2, 3] },
  { id: 2, name: 'Mobile App', progress: 30, color: '#10b981', description: 'React Native cross-platform app', memberIds: [2, 4, 5] },
  { id: 3, name: 'API Refactor', progress: 90, color: '#f59e0b', description: 'Backend API modernization', memberIds: [1, 3, 5] },
]

const DEFAULT_MEMBERS = [
  { id: 1, name: 'Leanne Graham', email: 'Sincere@april.biz', role: 'Lead Developer' },
  { id: 2, name: 'Ervin Howell', email: 'Shanna@melissa.tv', role: 'Backend Developer' },
  { id: 3, name: 'Clementine Bauch', email: 'Nathan@yesenia.net', role: 'UI Designer' },
  { id: 4, name: 'Patricia Lebsack', email: 'Julianne@kory.org', role: 'QA Engineer' },
  { id: 5, name: 'Chelsey Dietrich', email: 'Lucio@annie.ca', role: 'DevOps' },
]

export const useTaskStore = defineStore('tasks', {
  state: () => ({
    tasks: load(KEYS.TASKS, []),
    projects: load(KEYS.PROJECTS, DEFAULT_PROJECTS),
    members: load(KEYS.MEMBERS, DEFAULT_MEMBERS),
    loading: false,
    error: null,
  }),

  getters: {
    tasksByStatus: (state) => (status) => state.tasks.filter(t => t.status === status),
    completedCount: (state) => state.tasks.filter(t => t.status === 'completed').length,
    completionRate: (state) => {
      if (!state.tasks.length) return 0
      return Math.round((state.tasks.filter(t => t.status === 'completed').length / state.tasks.length) * 100)
    },
    getProjectById: (state) => (id) => state.projects.find(p => p.id === id),
  },

  actions: {
    _save() {
      localStorage.setItem(KEYS.TASKS, JSON.stringify(this.tasks))
      localStorage.setItem(KEYS.PROJECTS, JSON.stringify(this.projects))
      localStorage.setItem(KEYS.MEMBERS, JSON.stringify(this.members))
    },

    async fetchTasks() {
      if (this.tasks.length > 0) return
      this.loading = true
      try {
        const { data } = await axios.get('https://jsonplaceholder.typicode.com/todos?_limit=12')
        this.tasks = data.map(t => ({
          id: t.id,
          title: t.title.charAt(0).toUpperCase() + t.title.slice(1),
          description: 'Imported from REST API. Update this description.',
          status: t.completed ? 'completed' : (t.id % 3 === 0 ? 'in-progress' : 'pending'),
          projectId: (t.id % 3) + 1,
          priority: t.id % 3 === 0 ? 'high' : (t.id % 2 === 0 ? 'medium' : 'low'),
          dueDate: new Date(Date.now() + t.id * 86400000).toISOString().split('T')[0],
          createdAt: new Date().toISOString(),
          assigneeIds: [((t.id - 1) % 5) + 1],
        }))
        this._save()
      } catch { this.error = 'Failed to fetch tasks' }
      finally { this.loading = false }
    },

    addTask(task) {
      const t = { ...task, id: Date.now(), createdAt: new Date().toISOString(), status: task.status || 'pending' }
      this.tasks.unshift(t)
      this._save()
      return t
    },

    editTask(id, updates) {
      const i = this.tasks.findIndex(t => t.id === id)
      if (i !== -1) { this.tasks[i] = { ...this.tasks[i], ...updates }; this._save() }
    },

    updateTaskStatus(id, status) {
      const t = this.tasks.find(t => t.id === id)
      if (t) { t.status = status; this._save() }
    },

    deleteTask(id) { this.tasks = this.tasks.filter(t => t.id !== id); this._save() },

    addProject(p) {
      this.projects.push({ ...p, id: Date.now(), progress: p.progress || 0, memberIds: p.memberIds || [] })
      this._save()
    },

    editProject(id, updates) {
      const i = this.projects.findIndex(p => p.id === id)
      if (i !== -1) { this.projects[i] = { ...this.projects[i], ...updates }; this._save() }
    },

    deleteProject(id) {
      this.projects = this.projects.filter(p => p.id !== id)
      this.tasks = this.tasks.filter(t => t.projectId !== id)
      this._save()
    },

    addMember(m) { this.members.push({ ...m, id: Date.now() }); this._save() },

    editMember(id, updates) {
      const i = this.members.findIndex(m => m.id === id)
      if (i !== -1) { this.members[i] = { ...this.members[i], ...updates }; this._save() }
    },

    deleteMember(id) { this.members = this.members.filter(m => m.id !== id); this._save() },

    clearAllData() {
      this.tasks = []
      this.projects = [...DEFAULT_PROJECTS]
      this.members = [...DEFAULT_MEMBERS]
      this._save()
    },

    exportData() {
      const lines = [
        'DevBoard Export Report',
        `Generated: ${new Date().toLocaleString()}`,
        '',
        '## SUMMARY',
        `Total Tasks: ${this.tasks.length}`,
        `Completed: ${this.completedCount}`,
        `Projects: ${this.projects.length}`,
        `Team Members: ${this.members.length}`,
        '',
        '## PROJECTS',
        'Name,Progress,Description',
        ...this.projects.map(p => `"${p.name}",${p.progress}%,"${p.description || ''}"`),
        '',
        '## TASKS',
        'Title,Status,Priority,Project,Due Date',
        ...this.tasks.map(t => {
          const proj = this.projects.find(p => p.id === t.projectId)
          return `"${t.title}",${t.status},${t.priority},"${proj?.name || 'N/A'}",${t.dueDate || ''}`
        }),
        '',
        '## TEAM MEMBERS',
        'Name,Email,Role',
        ...this.members.map(m => `"${m.name}","${m.email}","${m.role}"`),
      ]
      const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `devboard-report-${new Date().toISOString().split('T')[0]}.txt`
      a.click()
      URL.revokeObjectURL(url)
    },
  },
})
