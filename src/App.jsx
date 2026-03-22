import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Guide from './pages/Guide'
import Anatomy from './pages/Anatomy'
import Chronicles from './pages/Chronicles'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/guide" element={<Guide />} />
      <Route path="/anatomy" element={<Anatomy />} />
      <Route path="/chronicles" element={<Chronicles />} />
    </Routes>
  )
}

export default App
