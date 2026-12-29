import { useDroppable } from '@dnd-kit/core'
import TaskCard from './TaskCard'

export default function Column({ id, title, tasks, onDelete }) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <div
      ref={setNodeRef}
      className={`min-h-64 rounded-xl p-3 ${
        isOver ? 'bg-indigo-100 dark:bg-indigo-950' : 'bg-slate-100 dark:bg-slate-800/50'
      }`}
    >
      <h2 className="mb-3 font-semibold">
        {title} ({tasks.length})
      </h2>
      <div className="space-y-2">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onDelete={onDelete} />
        ))}
      </div>
    </div>
  )
}