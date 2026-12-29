import { BrowserRouter, Route, Routes } from 'react-router'
import Layout, { pages } from './Layout'
import Board from './pages/Board'
import Projects from './pages/Projects'

const screens = {
  '/projects': <Projects />,
  '/board': <Board />,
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