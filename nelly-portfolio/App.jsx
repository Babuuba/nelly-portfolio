import { Routes, Route } from 'react-router-dom'
import './App.css'
import Portfolio from './src/Portfolio'
import Samples from './src/Samples'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="/samples" element={<Samples />} />
    </Routes>
  )
}

export default App