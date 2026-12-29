import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { initialMembers, initialProjects, initialTasks } from '../data/mockData'

export const useStore = create(
  persist(
    (set) => ({
      projects: initialProjects,
      tasks: initialTasks,
      members: initialMembers,

      addProject: (name, description) =>
        set((state) => ({
          projects: [...state.projects, { id: crypto.randomUUID(), name, description }],
        })),

      deleteProject: (id) =>
        set((state) => ({
          projects: state.projects.filter((project) => project.id !== id),
          tasks: state.tasks.filter((task) => task.projectId !== id),
        })),

      addTask: (task) =>
        set((state) => ({
          tasks: [...state.tasks, { ...task, id: crypto.randomUUID(), status: 'todo' }],
        })),

      moveTask: (id, status) =>
        set((state) => ({
          tasks: state.tasks.map((task) => (task.id === id ? { ...task, status } : task)),
        })),

      assignTask: (id, assigneeId) =>
        set((state) => ({
          tasks: state.tasks.map((task) => (task.id === id ? { ...task, assigneeId } : task)),
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),

      addMember: (name, role) =>
        set((state) => ({
          members: [...state.members, { id: crypto.randomUUID(), name, role }],
        })),

      removeMember: (id) =>
        set((state) => ({
          members: state.members.filter((member) => member.id !== id),
          tasks: state.tasks.map((task) =>
            task.assigneeId === id ? { ...task, assigneeId: '' } : task,
          ),
        })),
    }),
    { name: 'flowdesk-data' },
  ),
)