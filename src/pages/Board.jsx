import { useState } from 'react'
import { DndContext } from '@dnd-kit/core'
import Column from '../components/Column'
import { useStore } from '../store/useStore'
import AiSuggest from '../components/AiSuggest'

const columns = [
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
]

const inputClass = 'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900'

export default function Board() {
  const { projects, tasks, addTask, moveTask, deleteTask } = useStore()
  const [projectId, setProjectId] = useState(projects[0]?.id ?? '')
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [dueDate, setDueDate] = useState('')

  const projectTasks = tasks.filter((task) => task.projectId === projectId)

  function handleSubmit(event) {
    event.preventDefault()
    if (!title.trim() || !projectId) return
    addTask({ projectId, title: title.trim(), priority, dueDate })
    setTitle('')
    setDueDate('')
  }

  function handleDragEnd({ active, over }) {
    if (over) moveTask(active.id, over.id)
  }

  if (projects.length === 0) {
    return <p className="text-slate-500">Create a project first.</p>
  }

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">Kanban Board</h1>
        <select
          aria-label="Select project"
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          className={inputClass}
        >
          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>
      </div>

      <form onSubmit={handleSubmit} className="mb-6 flex flex-col gap-2 sm:flex-row">
        <input
          aria-label="Task title"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={`${inputClass} flex-1`}
        />
        <select
          aria-label="Priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className={inputClass}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <input
          type="date"
          aria-label="Deadline"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className={inputClass}
        />
        <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white">Add Task</button>
      </form>
         <AiSuggest key={projectId} projectId={projectId} />
      <DndContext onDragEnd={handleDragEnd}>
        <div className="grid gap-4 lg:grid-cols-3">
          {columns.map((column) => (
            <Column
              key={column.id}
              id={column.id}
              title={column.title}
              tasks={projectTasks.filter((task) => task.status === column.id)}
              onDelete={deleteTask}
            />
          ))}
        </div>
      </DndContext>
    </section>
  )
}