import { useEffect, useState } from 'react'
import { NavLink, Outlet } from 'react-router'
import { useStore } from './store/useStore'


export const pages = [
  { path: '/', name: 'Overview' },
  { path: '/my-tasks', name: 'My Tasks' },
  { path: '/projects', name: 'Projects' },
  { path: '/board', name: 'Kanban Board' },
  { path: '/calendar', name: 'Calendar' },
  { path: '/team', name: 'Team Members' },
  { path: '/analytics', name: 'Analytics' },
  { path: '/settings', name: 'Workspace Settings' },
]

export default function Layout() {
  const workspaceName = useStore((state) => state.workspaceName)
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <div className="min-h-screen bg-white text-slate-900 md:flex dark:bg-slate-950 dark:text-white">
      <aside className="border-b border-slate-200 p-4 md:min-h-screen md:w-60 md:border-r md:border-b-0 dark:border-slate-800">
     <p className="text-xl font-bold text-indigo-500">FlowDesk</p>
     <p className="mb-4 text-xs text-slate-500">{workspaceName}</p>

        <nav className="flex flex-wrap gap-1 md:flex-col">
          {pages.map((page) => (
            <NavLink
              key={page.path}
              to={page.path}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm ${
                  isActive ? 'bg-indigo-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                }`
              }
            >
              {page.name}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={() => setDark(!dark)}
          className="mt-4 rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700"
        >
          {dark ? 'Light Mode' : 'Dark Mode'}
        </button>
      </aside>

      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  )
}