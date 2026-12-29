import { useState } from 'react'
import { currentUserId } from '../data/mockData'
import { useStore } from '../store/useStore'

const inputClass = 'rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700'

export default function Team() {
  const { members, tasks, addMember, removeMember } = useStore()
  const [name, setName] = useState('')
  const [role, setRole] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!name.trim() || !role.trim()) return
    addMember(name.trim(), role.trim())
    setName('')
    setRole('')
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-semibold">Team Members</h1>

      <form onSubmit={handleSubmit} className="mb-6 flex flex-col gap-2 sm:flex-row">
        <input aria-label="Name" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
        <input aria-label="Role" placeholder="Role" value={role} onChange={(e) => setRole(e.target.value)} className={inputClass} />
        <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white">Add Member</button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((member) => (
          <article key={member.id} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <h2 className="font-semibold">{member.name}</h2>
            <p className="text-sm text-slate-500">{member.role}</p>
            <p className="mt-2 text-sm">
              {tasks.filter((task) => task.assigneeId === member.id).length} assigned tasks
            </p>
            {member.id !== currentUserId && (
              <button onClick={() => removeMember(member.id)} className="mt-2 text-sm text-red-500">
                Remove
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}