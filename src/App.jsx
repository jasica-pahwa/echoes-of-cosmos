<<<<<<< Updated upstream
import { Routes, Route } from 'react-router-dom'
=======

import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
>>>>>>> Stashed changes
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Trivia from './pages/Trivia.jsx'
import './App.css'
import PlanetExplorer from './pages/PlanetExplorer.jsx'
import PlanetDetails from './pages/PlanetDetails.jsx'
import BuildRocket from './pages/BuildRocket.jsx'
<<<<<<< Updated upstream
=======
import NasaDiscoveries from './pages/NasaDiscoveries.jsx'
import './App.css'
import { useAuth } from './context/AuthContext.jsx'

function ProtectedLayout() {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" replace />
>>>>>>> Stashed changes

export default function App() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/trivia" element={<Trivia />} />
        <Route path="/planets" element={<PlanetExplorer />} />
        <Route path="/planets/:planetName" element={<PlanetDetails />} />
        <Route path="/build-rocket" element={<BuildRocket />} />
      </Routes>
      <Footer />
    </div>
  )
}


<<<<<<< Updated upstream

=======
  return (
    <Routes>

      {/* Public Home Page */}
      <Route
        path="/"
        element={
          <div style={{ position: 'relative', minHeight: '100vh' }}>
            <Navbar />
            <Home />
            <Footer />
          </div>
        }
      />

      {/* Login Page */}
      <Route
        path="/login"
        element={user ? <Navigate to="/" replace /> : <Login />}
      />

      {/* Protected Pages */}
      <Route element={<ProtectedLayout />}>
        <Route path="/trivia" element={<Trivia />} />
        <Route path="/planets" element={<PlanetExplorer />} />
        <Route path="/planets/:planetName" element={<PlanetDetails />} />
        <Route path="/build-rocket" element={<BuildRocket />} />
        <Route path="/nasa" element={<NasaDiscoveries />} />
      </Route>

      <Route path="/home" element={<Navigate to="/" replace />} />

      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  )
}
>>>>>>> Stashed changes
