import { format } from 'date-fns'
import { useStore } from '../store/useStore'
import ActivityTimeline from '../components/ActivityTimeline'


export default function Overview() {
  const { projects, tasks } = useStore()
  const today = format(new Date(), 'yyyy-MM-dd')
  const openTasks = tasks.filter((task) => task.status !== 'done')

  const stats = [
    { label: 'Projects', value: projects.length },
    { label: 'Total Tasks', value: tasks.length },
    { label: 'Completed', value: tasks.length - openTasks.length },
    { label: 'Overdue', value: openTasks.filter((task) => task.dueDate && task.dueDate < today).length },
  ]

  const upcoming = openTasks
    .filter((task) => task.dueDate >= today)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5)

  return (
    <section>
      <h1 className="mb-4 text-2xl font-semibold">Overview</h1>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <article key={stat.label} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className="mt-1 text-3xl font-bold">{stat.value}</p>
          </article>
        ))}
      </div>

      <h2 className="mt-8 mb-3 font-semibold">Upcoming Deadlines</h2>
      {upcoming.length === 0 && <p className="text-slate-500">No upcoming deadlines.</p>}
      <ul className="space-y-2">
        {upcoming.map((task) => (
          <li
            key={task.id}
            className="flex justify-between gap-2 rounded-lg border border-slate-200 p-3 text-sm dark:border-slate-800"
          >
            <span>{task.title}</span>
            <span className="text-slate-500">{format(new Date(`${task.dueDate}T00:00`), 'MMM d, yyyy')}</span>
          </li>
        ))}
      </ul>
      <ActivityTimeline />
    </section>
  )
}