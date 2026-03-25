import { Link, Outlet, useLocation } from 'react-router-dom'
import { Trophy, Menu, X, LogIn } from 'lucide-react'
import { useState } from 'react'

export default function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <div style={{ background: 'var(--color-bg-primary)', minHeight: '100vh' }}>
      {/* Navbar */}
      <nav style={{
        background: 'var(--color-bg-surface)',
        borderBottom: '1px solid var(--color-border)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
            <div style={{
              width: 36, height: 36, borderRadius: 8,
              background: 'var(--color-accent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Trophy size={20} color="#000" />
            </div>
            <span style={{ fontWeight: 700, fontSize: '1.125rem', color: 'var(--color-text-primary)', letterSpacing: '-0.02em' }}>
              Community<span style={{ color: 'var(--color-accent)' }}>League</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }} className="desktop-nav">
            <Link
              to="/"
              style={{
                color: isActive('/') ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                textDecoration: 'none',
                fontWeight: 500,
                fontSize: '0.9rem',
                transition: 'color 150ms ease',
              }}
            >
              Browse Leagues
            </Link>
            <Link
              to="/login"
              style={{
                display: 'flex', alignItems: 'center', gap: '0.375rem',
                background: 'var(--color-accent)',
                color: '#000',
                padding: '0.5rem 1.125rem',
                borderRadius: 'var(--radius-md)',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '0.875rem',
                transition: 'background 150ms ease',
              }}
            >
              <LogIn size={15} />
              Sign In
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: 'none', border: 'none', color: 'var(--color-text-primary)', cursor: 'pointer', padding: 4 }}
            className="mobile-menu-btn"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div style={{
            background: 'var(--color-bg-surface)',
            borderTop: '1px solid var(--color-border)',
            padding: '1rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
          }}>
            <Link to="/" onClick={() => setMobileOpen(false)} style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontWeight: 500 }}>Browse Leagues</Link>
            <Link to="/login" onClick={() => setMobileOpen(false)} style={{ color: 'var(--color-accent)', textDecoration: 'none', fontWeight: 600 }}>Sign In</Link>
          </div>
        )}
      </nav>

      {/* Page content */}
      <Outlet />

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--color-border)',
        padding: '2rem 1.5rem',
        marginTop: '4rem',
        textAlign: 'center',
        color: 'var(--color-text-muted)',
        fontSize: '0.875rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <Trophy size={14} color="var(--color-accent)" />
          <span style={{ fontWeight: 600, color: 'var(--color-text-secondary)' }}>CommunityLeague</span>
        </div>
        <p>Grassroots league management for schools, teams &amp; communities.</p>
      </footer>
    </div>
  )
}
