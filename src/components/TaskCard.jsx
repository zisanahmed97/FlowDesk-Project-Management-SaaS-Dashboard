import { useDraggable } from '@dnd-kit/core'

const priorityColors = {
  Low: 'bg-green-100 text-green-700',
  Medium: 'bg-amber-100 text-amber-700',
  High: 'bg-red-100 text-red-700',
}

export default function TaskCard({ task, onDelete }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id: task.id })

  const style = transform
    ? { transform: `translate(${transform.x}px, ${transform.y}px)` }
    : undefined

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={`rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900 ${
        transform ? 'relative z-10 shadow-lg' : ''
      }`}
    >
      <div className="flex items-start gap-2">
        <button
          {...listeners}
          {...attributes}
          aria-label={`Drag ${task.title}`}
          className="cursor-grab touch-none text-slate-400"
        >
          ⠿
        </button>
        <h3 className="text-sm font-medium">{task.title}</h3>
      </div>

      <div className="mt-3 flex items-center gap-2 text-xs">
        <span className={`rounded px-2 py-0.5 ${priorityColors[task.priority]}`}>{task.priority}</span>
        <span className="text-slate-500">{task.dueDate || 'No deadline'}</span>
        <button onClick={() => onDelete(task.id)} className="ml-auto text-red-500">
          Delete
        </button>
      </div>
    </article>
  )
}