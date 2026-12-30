import { BrowserRouter, Route, Routes } from 'react-router'
import Layout, { pages } from './Layout'
import Board from './pages/Board'
import MyTasks from './pages/MyTasks'
import Projects from './pages/Projects'
import Team from './pages/Team'
import CalendarPage from './pages/CalendarPage'
import Overview from './pages/Overview'
import Settings from './pages/Settings'
import { lazy, Suspense } from 'react'
 const Analytics = lazy(() => import('./pages/Analytics'))
const screens = {
  '/my-tasks': <MyTasks />,
  '/projects': <Projects />,
  '/board': <Board />,
  '/team': <Team />,
  '/calendar': <CalendarPage />,
  '/': <Overview />,
'/analytics':  (
  <Suspense fallback={<p>Loading...</p>}>
    <Analytics />
  </Suspense> ),
'/settings': <Settings />,
}

export default function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {pages.map((page) => (
            <Route
              key={page.path}
              path={page.path}
              element={screens[page.path] ?? <h1 className="text-2xl font-semibold">{page.name}</h1>}
            />
          ))}
        </Route>
      </Routes>
    </BrowserRouter>
  )
}