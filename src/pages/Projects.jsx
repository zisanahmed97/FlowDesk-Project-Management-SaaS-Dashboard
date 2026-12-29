import { useState } from 'react'
import { useStore } from '../store/useStore'

const inputClass = 'rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700'

export default function Projects() {
  const { projects, tasks, addProject, deleteProject } = useStore()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!name.trim()) return
    addProject(name.trim(), description.trim())
    setName('')
    setDescription('')
  }

  function getProgress(projectId) {
    const projectTasks = tasks.filter((task) => task.projectId === projectId)
    if (projectTasks.length === 0) return 0
    const done = projectTasks.filter((task) => task.status === 'done').length
    return Math.round((done / projectTasks.length) * 100)
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-semibold">Projects</h1>

      <form onSubmit={handleSubmit} className="mb-6 flex flex-col gap-2 sm:flex-row">
        <input
          aria-label="Project name"
          placeholder="Project name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
        />
        <input
          aria-label="Description"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={`${inputClass} flex-1`}
        />
        <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white">Add Project</button>
      </form>

      {projects.length === 0 && <p className="text-slate-500">No projects yet.</p>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.id} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <h2 className="font-semibold">{project.name}</h2>
            <p className="mt-1 text-sm text-slate-500">{project.description}</p>

            <div className="mt-4 h-2 rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-2 rounded-full bg-indigo-600"
                style={{ width: `${getProgress(project.id)}%` }}
              />
            </div>
            <p className="mt-1 text-xs text-slate-500">{getProgress(project.id)}% complete</p>

            <button
              onClick={() => window.confirm('Delete this project?') && deleteProject(project.id)}
              className="mt-3 text-sm text-red-500"
            >
              Delete
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}