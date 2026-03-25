import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Suspense, lazy } from 'react'
import { AuthProvider } from './hooks/useAuth'

import PublicLayout from './components/layout/PublicLayout'
import DashboardLayout from './components/layout/DashboardLayout'

// Public pages
import Directory from './pages/public/Directory'
import LeagueHome from './pages/public/LeagueHome'
import MatchDetail from './pages/public/MatchDetail'
import TeamProfile from './pages/public/TeamProfile'
import PlayerProfile from './pages/public/PlayerProfile'
import FullStandings from './pages/public/FullStandings'
import AllFixtures from './pages/public/AllFixtures'

// Auth pages
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import AcceptInvite from './pages/auth/AcceptInvite'

// Dashboard pages (lazy-loaded)
const OwnerDashboard = lazy(() => import('./pages/dashboard/OwnerDashboard'))
const CreateLeague = lazy(() => import('./pages/dashboard/CreateLeague'))
const MembersManagement = lazy(() => import('./pages/dashboard/MembersManagement'))
const LeagueSettings = lazy(() => import('./pages/dashboard/LeagueSettings'))
const SquadManagement = lazy(() => import('./pages/team/SquadManagement'))
const AddPlayer = lazy(() => import('./pages/team/AddPlayer'))
const ScheduleMatch = lazy(() => import('./pages/matchday/ScheduleMatch'))
const EventLogger = lazy(() => import('./pages/matchday/EventLogger'))
const PostMatch = lazy(() => import('./pages/matchday/PostMatch'))

const queryClient = new QueryClient()

const LoadingFallback = () => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 200, color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
    Loading...
  </div>
)

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
      <BrowserRouter basename="/community-league">
        <Routes>
          {/* Public routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Directory />} />
            <Route path="/leagues/:leagueId" element={<LeagueHome />} />
            <Route path="/leagues/:leagueId/standings" element={<FullStandings />} />
            <Route path="/leagues/:leagueId/fixtures" element={<AllFixtures />} />
            <Route path="/leagues/:leagueId/matches/:matchId" element={<MatchDetail />} />
            <Route path="/leagues/:leagueId/teams/:teamId" element={<TeamProfile />} />
            <Route path="/leagues/:leagueId/players/:playerId" element={<PlayerProfile />} />
          </Route>

          {/* Auth routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/invite/:token" element={<AcceptInvite />} />

          {/* Dashboard routes */}
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={
              <Suspense fallback={<LoadingFallback />}><OwnerDashboard /></Suspense>
            } />
            <Route path="/dashboard/create-league" element={
              <Suspense fallback={<LoadingFallback />}><CreateLeague /></Suspense>
            } />
            <Route path="/dashboard/leagues/:leagueId/members" element={
              <Suspense fallback={<LoadingFallback />}><MembersManagement /></Suspense>
            } />
            <Route path="/dashboard/leagues/:leagueId/settings" element={
              <Suspense fallback={<LoadingFallback />}><LeagueSettings /></Suspense>
            } />
            <Route path="/dashboard/leagues/:leagueId/teams/:teamId" element={
              <Suspense fallback={<LoadingFallback />}><SquadManagement /></Suspense>
            } />
            <Route path="/dashboard/leagues/:leagueId/teams/:teamId/add-player" element={
              <Suspense fallback={<LoadingFallback />}><AddPlayer /></Suspense>
            } />
            <Route path="/dashboard/leagues/:leagueId/matches/new" element={
              <Suspense fallback={<LoadingFallback />}><ScheduleMatch /></Suspense>
            } />
            <Route path="/dashboard/leagues/:leagueId/matches/:matchId/live" element={
              <Suspense fallback={<LoadingFallback />}><EventLogger /></Suspense>
            } />
            <Route path="/dashboard/leagues/:leagueId/matches/:matchId/summary" element={
              <Suspense fallback={<LoadingFallback />}><PostMatch /></Suspense>
            } />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  )
}

export default App
