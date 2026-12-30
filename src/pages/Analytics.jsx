import { Bar, BarChart, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useStore } from '../store/useStore'

const statuses = [
  { id: 'todo', name: 'To Do', fill: '#94a3b8' },
  { id: 'in-progress', name: 'In Progress', fill: '#f59e0b' },
  { id: 'done', name: 'Done', fill: '#22c55e' },
]

const cardClass = 'rounded-xl border border-slate-200 p-4 dark:border-slate-800'

export default function Analytics() {
  const { projects, tasks } = useStore()

  const statusData = statuses.map((status) => ({
    ...status,
    value: tasks.filter((task) => task.status === status.id).length,
  }))

  const projectData = projects.map((project) => ({
    name: project.name,
    tasks: tasks.filter((task) => task.projectId === project.id).length,
  }))

  return (
    <section>
      <h1 className="mb-4 text-2xl font-semibold">Analytics</h1>

      <div className="grid gap-4 lg:grid-cols-2">
        <article className={cardClass}>
          <h2 className="mb-3 font-semibold">Tasks by Status</h2>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={90} />
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </article>

        <article className={cardClass}>
          <h2 className="mb-3 font-semibold">Tasks per Project</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={projectData}>
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="tasks" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </article>
      </div>
    </section>
  )
}