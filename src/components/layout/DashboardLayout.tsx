import { Link, Outlet, useLocation } from 'react-router-dom'
import { Trophy, LayoutDashboard, Users, Calendar, BarChart2, UserCheck, Settings, Bell, ChevronLeft, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { getLeague } from '../../data/mock'

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'Teams', icon: Users, path: '/dashboard/leagues/optimus-league/teams/team-phoenix' },
  { label: 'Fixtures', icon: Calendar, path: '/dashboard/leagues/optimus-league/matches/new' },
  { label: 'Standings', icon: BarChart2, path: '/leagues/optimus-league/standings' },
  { label: 'Members', icon: UserCheck, path: '/dashboard/leagues/optimus-league/members' },
  { label: 'Settings', icon: Settings, path: '/dashboard/leagues/optimus-league/settings' },
]

export default function DashboardLayout() {
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const league = getLeague()

  const isActive = (path: string) => location.pathname.startsWith(path) && path !== '/dashboard'
    ? true
    : location.pathname === path

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--color-bg-light)' }}>
      {/* Sidebar overlay on mobile */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 40 }}
        />
      )}

      {/* Sidebar */}
      <aside style={{
        width: 240,
        background: '#fff',
        borderRight: '1px solid var(--color-border-light)',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        top: 0,
        left: sidebarOpen ? 0 : undefined,
        bottom: 0,
        zIndex: 50,
        transition: 'transform 200ms ease',
      }} className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        {/* Logo */}
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--color-border-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Trophy size={17} color="#000" />
            </div>
            <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-text-dark)', letterSpacing: '-0.01em' }}>
              Community<span style={{ color: 'var(--color-accent)' }}>League</span>
            </span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }} className="sidebar-close">
            <X size={18} />
          </button>
        </div>

        {/* League context */}
        <div style={{ padding: '1rem 1.5rem', background: 'var(--color-accent-subtle)', borderBottom: '1px solid var(--color-border-light)' }}>
          <p style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 0.25rem' }}>Active League</p>
          <p style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-text-dark)', margin: 0 }}>{league.name}</p>
          <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: '0.125rem 0 0' }}>{league.location}</p>
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, padding: '0.75rem 0.75rem' }}>
          {navItems.map(item => {
            const active = isActive(item.path)
            return (
              <Link
                key={item.label}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.625rem',
                  padding: '0.625rem 0.875rem',
                  borderRadius: 'var(--radius-md)',
                  textDecoration: 'none',
                  marginBottom: 2,
                  background: active ? 'var(--color-accent-subtle)' : 'transparent',
                  color: active ? 'var(--color-accent)' : 'var(--color-text-dark-secondary)',
                  fontWeight: active ? 600 : 500,
                  fontSize: '0.875rem',
                  transition: 'all 150ms ease',
                }}
              >
                <item.icon size={17} />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Bottom: back to public */}
        <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--color-border-light)' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-muted)', fontSize: '0.8rem', textDecoration: 'none', fontWeight: 500 }}>
            <ChevronLeft size={14} />
            Back to public view
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, marginLeft: 240, display: 'flex', flexDirection: 'column' }} className="dashboard-main">
        {/* Top header */}
        <header style={{
          height: 60,
          background: '#fff',
          borderBottom: '1px solid var(--color-border-light)',
          padding: '0 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 30,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button
              onClick={() => setSidebarOpen(true)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', display: 'none' }}
              className="sidebar-toggle"
              aria-label="Open sidebar"
            >
              <Menu size={20} />
            </button>
            <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--color-text-dark)' }}>{league.name}</span>
            <span style={{
              fontSize: '0.7rem', fontWeight: 600, padding: '2px 8px',
              background: 'var(--color-success-subtle)',
              color: 'var(--color-success)',
              borderRadius: 'var(--radius-full)',
              textTransform: 'uppercase', letterSpacing: '0.05em',
            }}>{league.status}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', position: 'relative' }} aria-label="Notifications">
              <Bell size={20} />
            </button>
            <div style={{
              width: 34, height: 34,
              borderRadius: '50%',
              background: 'var(--color-accent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: '0.8rem', color: '#000', cursor: 'pointer',
            }}>
              EO
            </div>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, padding: '2rem 1.5rem' }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
