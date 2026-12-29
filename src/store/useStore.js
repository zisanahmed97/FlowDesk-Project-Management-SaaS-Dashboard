import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { initialProjects, initialTasks } from '../data/mockData'

export const useStore = create(
  persist(
    (set) => ({
      projects: initialProjects,
      tasks: initialTasks,

      addProject: (name, description) =>
        set((state) => ({
          projects: [...state.projects, { id: crypto.randomUUID(), name, description }],
        })),

      deleteProject: (id) =>
        set((state) => ({
          projects: state.projects.filter((project) => project.id !== id),
          tasks: state.tasks.filter((task) => task.projectId !== id),
        })),
    }),
    { name: 'flowdesk-data' },
  ),
)