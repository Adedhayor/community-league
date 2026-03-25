import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, MapPin, Users, Trophy } from 'lucide-react'
import { getLeague, getTeams } from '../../data/mock'
import { Badge, EmptyState } from '../../components/ui'
import { formatDate } from '../../lib/utils'

const filterOptions = ['All', 'Active', 'Completed', 'Soccer']

export default function Directory() {
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')

  const league = getLeague()
  const teams = getTeams()
  const leagues = [league]

  const filtered = useMemo(() => {
    return leagues.filter(l => {
      const matchesSearch = l.name.toLowerCase().includes(search.toLowerCase()) ||
        (l.location ?? '').toLowerCase().includes(search.toLowerCase())
      const matchesFilter = activeFilter === 'All' ||
        (activeFilter === 'Soccer' ? l.sportType === 'soccer' : l.status === activeFilter)
      return matchesSearch && matchesFilter
    })
  }, [search, activeFilter, leagues])

  return (
    <div>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(120,53,15,0.35) 0%, var(--color-bg-surface) 100%)',
        borderBottom: '1px solid var(--color-border)',
        padding: '4rem 1.5rem 3rem',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--color-accent-subtle)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 'var(--radius-full)', padding: '0.25rem 0.875rem', marginBottom: '1.25rem' }}>
            <Trophy size={13} color="var(--color-accent)" />
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-accent-text)', letterSpacing: '0.04em' }}>Grassroots League Management</span>
          </div>
          <h1 style={{ margin: '0 0 0.5rem', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--color-text-primary)' }}>
            Find Your League
          </h1>
          <p style={{ margin: '0 0 2rem', color: 'var(--color-text-secondary)', fontSize: '1.05rem' }}>
            Browse active leagues, check standings, and follow your team.
          </p>
          <div style={{ position: 'relative', maxWidth: 420, margin: '0 auto' }}>
            <Search size={16} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)', pointerEvents: 'none' }} />
            <input
              type="text"
              placeholder="Search leagues or locations..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem 1rem 0.75rem 2.5rem',
                background: 'var(--color-bg-elevated)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xl)',
                color: 'var(--color-text-primary)',
                fontSize: '0.9rem',
                outline: 'none',
                boxSizing: 'border-box',
                fontFamily: 'var(--font-body)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Filters + Grid */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.75rem', overflowX: 'auto', paddingBottom: 4 }}>
          {filterOptions.map(f => (
            <button key={f} onClick={() => setActiveFilter(f)} style={{
              padding: '0.4rem 1rem',
              borderRadius: 'var(--radius-full)',
              border: `1px solid ${activeFilter === f ? 'var(--color-accent)' : 'var(--color-border)'}`,
              background: activeFilter === f ? 'var(--color-accent-subtle)' : 'transparent',
              color: activeFilter === f ? 'var(--color-accent-text)' : 'var(--color-text-secondary)',
              fontWeight: activeFilter === f ? 600 : 500,
              fontSize: '0.825rem',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'all var(--transition-fast)',
              fontFamily: 'var(--font-body)',
            }}>
              {f}
            </button>
          ))}
        </div>

        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.825rem', marginBottom: '1.25rem' }}>
          {filtered.length} {filtered.length === 1 ? 'league' : 'leagues'} found
        </p>

        {filtered.length === 0 ? (
          <EmptyState dark title="No leagues found" description="Try a different search term or filter." />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
            {filtered.map(l => {
              const teamCount = teams.filter(t => t.leagueId === l.id).length
              return (
                <Link key={l.id} to={`/leagues/${l.id}`} style={{ textDecoration: 'none' }}>
                  <div
                    style={{
                      background: 'var(--color-bg-surface)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-lg)',
                      padding: '1.25rem',
                      height: '100%',
                      boxSizing: 'border-box',
                      transition: 'transform var(--transition-fast), border-color var(--transition-fast)',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.borderColor = 'var(--color-accent)' }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--color-border)' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.875rem', marginBottom: '0.875rem' }}>
                      <div style={{ width: 48, height: 48, borderRadius: 12, background: 'linear-gradient(135deg, var(--color-accent), #d97706)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Trophy size={22} color="#000" />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{l.name}</h3>
                        <p style={{ margin: '0.125rem 0 0', fontSize: '0.775rem', color: 'var(--color-text-muted)', textTransform: 'capitalize' }}>{l.sportType}</p>
                      </div>
                      <Badge variant={l.status === 'Active' ? 'success' : l.status === 'Completed' ? 'neutral' : 'warning'} size="sm">{l.status}</Badge>
                    </div>
                    {l.description && (
                      <p style={{ margin: '0 0 0.875rem', fontSize: '0.825rem', color: 'var(--color-text-secondary)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {l.description}
                      </p>
                    )}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--color-border-subtle)', paddingTop: '0.75rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.325rem', color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>
                        <MapPin size={11} /><span>{l.location}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.325rem', color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>
                        <Users size={11} /><span>{teamCount} teams</span>
                      </div>
                      <span style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>
                        {formatDate(l.startDate, { month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
