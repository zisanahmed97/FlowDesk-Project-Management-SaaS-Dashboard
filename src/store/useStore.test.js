// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest'
import { useStore } from './useStore'

describe('useStore', () => {
  beforeEach(() => useStore.getState().resetData())

  it('adds a project', () => {
    useStore.getState().addProject('Test Project', 'Demo')
    expect(useStore.getState().projects.at(-1).name).toBe('Test Project')
  })

  it('moves a task to another column', () => {
    useStore.getState().moveTask('t2', 'done')
    expect(useStore.getState().tasks.find((task) => task.id === 't2').status).toBe('done')
  })

  it('removes tasks when a project is deleted', () => {
    useStore.getState().deleteProject('p1')
    expect(useStore.getState().tasks.some((task) => task.projectId === 'p1')).toBe(false)
  })
})