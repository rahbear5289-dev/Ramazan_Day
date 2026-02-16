import { Routes, Route } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Doc from './pages/Doc'
import Download from './pages/Download'
import Login from './pages/Login'
import Signup from './pages/Signup'
import './App.css'

function App() {
  return (
    <div className="min-h-screen">
      <Routes>
        {/* Routes with Navbar */}
        <Route path="/" element={<><Navbar /><Home /></>} />
        <Route path="/about" element={<><Navbar /><About /></>} />
        <Route path="/doc" element={<><Navbar /><Doc /></>} />
        <Route path="/download" element={<><Navbar /><Download /></>} />

        {/* Auth routes without Navbar (full-screen) */}
        <Route path="/login/*" element={<Login />} />
        <Route path="/signup/*" element={<Signup />} />
      </Routes>
    </div>
  )
}

export default App
