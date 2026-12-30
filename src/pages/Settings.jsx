import { useState } from 'react'
import { useStore } from '../store/useStore'

export default function Settings() {
  const { workspaceName, setWorkspaceName, resetData } = useStore()
  const [name, setName] = useState(workspaceName)
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!name.trim()) return
    setWorkspaceName(name.trim())
    setMessage('Settings saved.')
  }

  function handleReset() {
    if (!window.confirm('Reset all data? This cannot be undone.')) return
    resetData()
    setName('My Workspace')
    setMessage('Demo data restored.')
  }

  return (
    <section className="max-w-md">
      <h1 className="mb-4 text-2xl font-semibold">Workspace Settings</h1>

      <form onSubmit={handleSubmit} className="space-y-2">
        <label htmlFor="workspace" className="block text-sm font-medium">Workspace name</label>
        <input
          id="workspace"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700"
        />
        <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white">Save</button>
      </form>

      <p role="status" className="mt-3 text-sm text-green-600">{message}</p>

      <button onClick={handleReset} className="mt-6 text-sm text-red-500">Reset demo data</button>
    </section>
  )
}