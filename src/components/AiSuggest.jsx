import { useState } from 'react'
import { getSuggestions } from '../services/aiService'
import { useStore } from '../store/useStore'

export default function AiSuggest({ projectId }) {
  const addTask = useStore((state) => state.addTask)
  const [description, setDescription] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [added, setAdded] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    if (!description.trim()) return
    setLoading(true)
    setError('')
    try {
      setResult(await getSuggestions(description))
      setAdded(false)
    } catch {
      setError('Could not get suggestions. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function handleAdd() {
    result.subtasks.forEach((title) => addTask({ projectId, title, priority: 'Medium', dueDate: '' }))
    setAdded(true)
  }

  return (
    <div className="mb-6 rounded-xl border border-indigo-300 p-4 dark:border-indigo-800">
      <h2 className="mb-2 font-semibold">AI Task Suggestions (demo)</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
        <input
          aria-label="Task description"
          placeholder="Describe your task, e.g. Build a login screen"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="flex-1 rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700"
        />
        <button
          disabled={loading}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white disabled:opacity-50"
        >
          {loading ? 'Thinking...' : 'Suggest'}
        </button>
      </form>

      {error && <p role="alert" className="mt-2 text-sm text-red-500">{error}</p>}

      {result && (
        <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <h3 className="font-medium">Subtasks</h3>
            <ul className="list-disc pl-5">
              {result.subtasks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <button onClick={handleAdd} disabled={added} className="mt-2 text-indigo-500 disabled:opacity-50">
              {added ? 'Added to board' : 'Add all to board'}
            </button>
          </div>
          <div>
            <h3 className="font-medium">Checklist</h3>
            {result.checklist.map((item) => (
              <label key={item} className="flex items-center gap-2">
                <input type="checkbox" />
                {item}
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}