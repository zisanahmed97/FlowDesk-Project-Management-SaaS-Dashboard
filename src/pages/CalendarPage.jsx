import { useState } from 'react'
import {
  addMonths, eachDayOfInterval, endOfMonth, endOfWeek, format,
  isSameMonth, isToday, startOfMonth, startOfWeek, subMonths,
} from 'date-fns'
import { useStore } from '../store/useStore'

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const buttonClass = 'rounded-lg border border-slate-300 px-3 py-1 text-sm dark:border-slate-700'

export default function CalendarPage() {
  const tasks = useStore((state) => state.tasks)
  const [month, setMonth] = useState(new Date())

  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(month)),
    end: endOfWeek(endOfMonth(month)),
  })

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">{format(month, 'MMMM yyyy')}</h1>
        <div className="flex gap-2">
          <button className={buttonClass} onClick={() => setMonth(subMonths(month, 1))}>Previous</button>
          <button className={buttonClass} onClick={() => setMonth(new Date())}>Today</button>
          <button className={buttonClass} onClick={() => setMonth(addMonths(month, 1))}>Next</button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="grid min-w-[640px] grid-cols-7 gap-1">
          {weekDays.map((day) => (
            <p key={day} className="text-center text-xs font-semibold text-slate-500">{day}</p>
          ))}

          {days.map((day) => {
            const date = format(day, 'yyyy-MM-dd')
            const dayTasks = tasks.filter((task) => task.dueDate === date)

            return (
              <div
                key={date}
                className={`min-h-24 rounded-lg border p-1 ${
                  isToday(day) ? 'border-indigo-500' : 'border-slate-200 dark:border-slate-800'
                } ${isSameMonth(day, month) ? '' : 'opacity-40'}`}
              >
                <p className="text-xs">{format(day, 'd')}</p>
                {dayTasks.map((task) => (
                  <p
                    key={task.id}
                    title={task.title}
                    className={`mt-1 truncate rounded bg-indigo-100 px-1 text-xs text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200 ${
                      task.status === 'done' ? 'line-through' : ''
                    }`}
                  >
                    {task.title}
                  </p>
                ))}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}