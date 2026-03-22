import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Guide from './pages/Guide'
import SpotDetail from './pages/SpotDetail'
import Anatomy from './pages/Anatomy'
import DishDetail from './pages/DishDetail'
import Chronicles from './pages/Chronicles'
import ChronicleDetail from './pages/ChronicleDetail'

function App() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="guide" element={<Guide />} />
          <Route path="guide/:slug" element={<SpotDetail />} />
          <Route path="anatomy" element={<Anatomy />} />
          <Route path="anatomy/:slug" element={<DishDetail />} />
          <Route path="chronicles" element={<Chronicles />} />
          <Route path="chronicles/:slug" element={<ChronicleDetail />} />
        </Route>
      </Routes>
    </AnimatePresence>
  )
}

export default App
