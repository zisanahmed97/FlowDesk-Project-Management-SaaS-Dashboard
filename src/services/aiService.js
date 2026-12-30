const templates = [
  {
    keywords: ['login', 'signup', 'auth'],
    subtasks: ['Design the form UI', 'Add input validation', 'Connect the auth API', 'Handle error states'],
    checklist: ['Password is hidden', 'Errors are clear', 'Works on mobile'],
  },
  {
    keywords: ['page', 'design', 'website', 'dashboard'],
    subtasks: ['Create a wireframe', 'Build the layout', 'Make it responsive', 'Review with the team'],
    checklist: ['Dark mode checked', 'Keyboard friendly', 'No layout overflow'],
  },
]

const fallback = {
  subtasks: ['Define requirements', 'Break down the work', 'Implement the feature', 'Test and review'],
  checklist: ['Requirements are clear', 'Edge cases tested', 'Documentation updated'],
}

// Mock response. Replace the body with a call to your backend later.
export async function getSuggestions(description) {
  await new Promise((resolve) => setTimeout(resolve, 800))
  const text = description.toLowerCase()
  const match = templates.find((t) => t.keywords.some((word) => text.includes(word)))
  const { subtasks, checklist } = match ?? fallback
  return { subtasks, checklist }
}