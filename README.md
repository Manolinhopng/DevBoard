<div align="center">

# 🚀 DevBoard

**A modern project and task management dashboard built with Vue 3**

[![Vue](https://img.shields.io/badge/Vue-3.x-42b883?logo=vue.js&logoColor=white)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Pinia](https://img.shields.io/badge/Pinia-3.x-f7d336?logo=pinia&logoColor=black)](https://pinia.vuejs.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

</div>

---

## 📋 Overview

DevBoard is a full-featured team task and project management dashboard. It provides a clean, intuitive UI for tracking work across multiple projects, managing tasks via a Kanban board, and collaborating with team members — all in a single, fast web application.

---

## ✨ Features

- 🗂️ **Project Management** — Create, edit, and track projects with status and progress indicators
- 📋 **Kanban Board** — Drag-and-drop task management across customizable columns (`Todo`, `In Progress`, `Done`)
- 📊 **Dashboard Overview** — At-a-glance metrics for tasks, projects, and team activity
- 👥 **Team Member Assignment** — Assign tasks and projects to specific team members with avatar display
- 🔐 **Authentication** — Login and registration flow with persistent session via Pinia store
- ⚙️ **Settings** — User profile and preferences configuration
- 🌙 **Dark-first Design** — Modern dark UI with glassmorphism elements and smooth animations

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Vue 3](https://vuejs.org/) + Composition API (`<script setup>`) |
| Build Tool | [Vite 8](https://vitejs.dev/) |
| State Management | [Pinia](https://pinia.vuejs.org/) |
| Routing | [Vue Router 4](https://router.vuejs.org/) |
| Styling | [Tailwind CSS v3](https://tailwindcss.com/) |
| Icons | [Lucide Vue Next](https://lucide.dev/) |
| Drag & Drop | [vuedraggable](https://github.com/SortableJS/vue.draggable.next) |
| HTTP Client | [Axios](https://axios-http.com/) |
| GraphQL | [@apollo/client](https://www.apollographql.com/docs/react/) + [@vue/apollo-composable](https://v4.apollo.vuejs.org/) |
| Utilities | [@vueuse/core](https://vueuse.org/) |

---

## 📁 Project Structure

```
DevBoard/
├── public/              # Static assets
├── src/
│   ├── assets/          # Images and global styles
│   ├── components/      # Reusable UI components
│   ├── composables/     # Vue composables (shared logic)
│   ├── layouts/         # Page layout wrappers
│   ├── router/          # Vue Router configuration
│   ├── services/        # API service modules
│   ├── stores/          # Pinia state stores
│   │   ├── auth.js      # Authentication state
│   │   └── tasks.js     # Tasks & projects state
│   ├── views/           # Page-level components
│   │   ├── Dashboard.vue
│   │   ├── KanbanBoard.vue
│   │   ├── Projects.vue
│   │   ├── Settings.vue
│   │   ├── Login.vue
│   │   └── Register.vue
│   ├── App.vue
│   ├── main.js
│   └── style.css
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [Bun](https://bun.sh/) (recommended) or npm/pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/Manolinhopng/DevBoard.git
cd DevBoard

# Install dependencies (using bun)
bun install

# Or with npm
npm install
```

### Development

```bash
# Start the dev server
bun run dev
# or
npm run dev
```

The app will be available at **http://localhost:5173**

### Build for Production

```bash
bun run build
# or
npm run build
```

### Preview Production Build

```bash
bun run preview
# or
npm run preview
```

---

## 📸 Views

| View | Description |
|---|---|
| `/login` | User authentication |
| `/register` | New account creation |
| `/dashboard` | Overview of stats, recent tasks, and projects |
| `/kanban` | Drag-and-drop Kanban task board |
| `/projects` | Full project listing and management |
| `/settings` | User profile and app preferences |

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">
Made with ❤️ by <a href="https://github.com/Manolinhopng">Manolinhopng</a>
</div>
