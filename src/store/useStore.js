import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { initialMembers, initialProjects, initialTasks } from '../data/mockData'

function log(state, message) {
  const entry = { id: crypto.randomUUID(), message, time: new Date().toISOString() }
  return [entry, ...state.activities].slice(0, 20)
}

export const useStore = create(
  persist(
    (set) => ({
      projects: initialProjects,
      tasks: initialTasks,
      members: initialMembers,
      activities: [],

      addProject: (name, description) =>
        set((state) => ({
          projects: [...state.projects, { id: crypto.randomUUID(), name, description }],
          activities: log(state, `Project "${name}" created`),
        })),

      deleteProject: (id) =>
        set((state) => ({
          projects: state.projects.filter((project) => project.id !== id),
          tasks: state.tasks.filter((task) => task.projectId !== id),
          activities: log(state, 'A project was deleted'),
        })),

      addTask: (task) =>
        set((state) => ({
          tasks: [...state.tasks, { ...task, id: crypto.randomUUID(), status: 'todo' }],
          activities: log(state, `Task "${task.title}" added`),
        })),

      moveTask: (id, status) =>
        set((state) => {
          const current = state.tasks.find((task) => task.id === id)
          if (!current || current.status === status) return state
          return {
            tasks: state.tasks.map((task) => (task.id === id ? { ...task, status } : task)),
            activities: log(state, `"${current.title}" moved to ${status}`),
          }
        }),

      assignTask: (id, assigneeId) =>
        set((state) => ({
          tasks: state.tasks.map((task) => (task.id === id ? { ...task, assigneeId } : task)),
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
          activities: log(state, 'A task was deleted'),
        })),

      addMember: (name, role) =>
        set((state) => ({
          members: [...state.members, { id: crypto.randomUUID(), name, role }],
          activities: log(state, `${name} joined the team`),
        })),

      removeMember: (id) =>
        set((state) => ({
          members: state.members.filter((member) => member.id !== id),
          tasks: state.tasks.map((task) =>
            task.assigneeId === id ? { ...task, assigneeId: '' } : task,
          ),
          activities: log(state, 'A member was removed'),
                workspaceName: 'My Workspace',

      setWorkspaceName: (workspaceName) => set({ workspaceName }),

      resetData: () =>
        set({
          projects: initialProjects,
          tasks: initialTasks,
          members: initialMembers,
          activities: [],
          workspaceName: 'My Workspace',
        }),
        })),
    }),
    { name: 'flowdesk-data' },
  ),
)