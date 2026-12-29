import { currentUserId } from '../data/mockData'
import { useStore } from '../store/useStore'

export default function MyTasks() {
  const { tasks, projects, moveTask } = useStore()
  const myTasks = tasks.filter((task) => task.assigneeId === currentUserId)

  return (
    <section>
      <h1 className="mb-4 text-2xl font-semibold">My Tasks</h1>

      {myTasks.length === 0 && (
        <p className="text-slate-500">Assign a task to yourself from the Kanban Board.</p>
      )}

      <ul className="space-y-2">
        {myTasks.map((task) => (
          <li
            key={task.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 p-3 dark:border-slate-800"
          >
            <div>
              <p className="font-medium">{task.title}</p>
              <p className="text-xs text-slate-500">
                {projects.find((project) => project.id === task.projectId)?.name} · {task.priority} ·{' '}
                {task.dueDate || 'No deadline'}
              </p>
            </div>
            <select
              aria-label={`Status of ${task.title}`}
              value={task.status}
              onChange={(e) => moveTask(task.id, e.target.value)}
              className="rounded border border-slate-300 bg-white p-1 text-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </li>
        ))}
      </ul>
    </section>
  )
}