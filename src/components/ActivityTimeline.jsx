import { formatDistanceToNow } from 'date-fns'
import { useStore } from '../store/useStore'

export default function ActivityTimeline() {
  const activities = useStore((state) => state.activities)

  return (
    <div className="mt-8">
      <h2 className="mb-3 font-semibold">Recent Activity</h2>
      {activities.length === 0 && <p className="text-slate-500">No activity yet.</p>}
      <ol className="space-y-3 border-l border-slate-200 pl-4 dark:border-slate-800">
        {activities.map((activity) => (
          <li key={activity.id} className="text-sm">
            <p>{activity.message}</p>
            <p className="text-xs text-slate-500">
              {formatDistanceToNow(new Date(activity.time), { addSuffix: true })}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}