import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'
import Homework from './pages/Homework'
import Intel from './pages/Intel'
import NotFound from './pages/NotFound'
import StorySoFar from './pages/StorySoFar'
import Summaries from './pages/Summaries'
import Summary from './pages/Summary'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="story" element={<StorySoFar />} />
          <Route path="homework" element={<Homework />} />
          <Route path="summaries" element={<Summaries />} />
          <Route path="summary/:slug" element={<Summary />} />
          <Route path="intel" element={<Intel />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
