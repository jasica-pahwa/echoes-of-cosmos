
import { lazy, Suspense } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'

import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import './App.css'

import useAuth from './context/useAuth.js'

const Login = lazy(() => import('./pages/Login.jsx'))
const CosmicWords = lazy(() => import('./games/CosmicWords.jsx'))
const PlanetExplorer = lazy(() => import('./pages/PlanetExplorer.jsx'))
const PlanetDetails = lazy(() => import('./pages/PlanetDetails.jsx'))
const PlanetComparison = lazy(() => import('./pages/PlanetComparison.jsx'))
const BuildRocket = lazy(() => import('./pages/BuildRocket.jsx'))
const MissionBadges = lazy(() => import('./pages/MissionBadges.jsx'))
const SpaceExplorerDashboard = lazy(() => import('./pages/SpaceExplorerDashboard.jsx'))
const NasaDiscoveries = lazy(() => import('./pages/NasaDiscoveries.jsx'))

function PageLoader() {
  return (
    <main
      className="wrap"
      style={{
        minHeight: '60vh',
        display: 'grid',
        placeItems: 'center'
      }}
    >
      Loading your next adventure…
    </main>
  )
}

function ProtectedLayout() {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <Navbar />
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
      <Footer />
    </div>
  )
}

function PublicHomeLayout() {
  return (
    <>
      <Navbar />
      <Home />
      <Footer />
    </>
  )
}

export default function App() {
  const { user } = useAuth()

  return (
    <Routes>
      <Route path="/" element={<PublicHomeLayout />} />
      <Route path="/home" element={<Navigate to="/" replace />} />

      <Route
        path="/login"
        element={
          user
            ? <Navigate to="/" replace />
            : (
              <Suspense fallback={<PageLoader />}>
                <Login />
              </Suspense>
            )
        }
      />

      <Route element={<ProtectedLayout />}>
        <Route path="/cosmic-words" element={<CosmicWords />} />
        <Route path="/trivia" element={<Navigate to="/cosmic-words" replace />} />
        <Route path="/planets" element={<PlanetExplorer />} />
        <Route path="/planet-comparison" element={<PlanetComparison />} />
        <Route path="/planets/:planetName" element={<PlanetDetails />} />
        <Route path="/build-rocket" element={<BuildRocket />} />
        <Route path="/badges" element={<MissionBadges />} />
        <Route path="/dashboard" element={<SpaceExplorerDashboard />} />
        <Route path="/nasa" element={<NasaDiscoveries />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
