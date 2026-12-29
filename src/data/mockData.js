export const initialProjects = [
  { id: 'p1', name: 'Website Redesign', description: 'Refresh the company website' },
  { id: 'p2', name: 'Mobile App', description: 'Build the first app release' },
]

export const initialTasks = [
  { id: 't1', projectId: 'p1', title: 'Design homepage', status: 'done', priority: 'High', dueDate: '2027-01-05' },
  { id: 't2', projectId: 'p1', title: 'Build navbar', status: 'todo', priority: 'Medium', dueDate: '2027-01-10' },
  { id: 't3', projectId: 'p2', title: 'Create login screen', status: 'in-progress', priority: 'Low', dueDate: '2027-01-15' },
]