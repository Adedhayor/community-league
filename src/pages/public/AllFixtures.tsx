import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, Calendar } from 'lucide-react'
import { getLeague, getMatches, getTeam } from '../../data/mock'
import { TeamBadge, Badge } from '../../components/ui'
import { formatDate, formatTime, getStatusVariant } from '../../lib/utils'

export default function AllFixtures() {
  const { leagueId } = useParams<{ leagueId: string }>()
  const league = getLeague()
  const matches = getMatches().sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime())

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '2rem 1.5rem 4rem' }}>
      <Link to={`/leagues/${leagueId}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', color: 'var(--color-text-muted)', fontSize: '0.825rem', fontWeight: 500, textDecoration: 'none', marginBottom: '1.5rem' }}>
        <ChevronLeft size={15} />{league.name}
      </Link>
      <h1 style={{ margin: '0 0 1.5rem', fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '-0.03em' }}>All Fixtures</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
        {matches.map(m => {
          const home = getTeam(m.homeTeamId)
          const away = getTeam(m.awayTeamId)
          if (!home || !away) return null
          const isCompleted = m.status === 'Completed'
          return (
            <Link key={m.id} to={`/leagues/${leagueId}/matches/${m.id}`} style={{ textDecoration: 'none' }}>
              <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '0.875rem 1.25rem', transition: 'border-color var(--transition-fast), transform var(--transition-fast)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-accent)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'flex-end' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-primary)', textAlign: 'right' }}>{home.name}</span>
                    <TeamBadge name={home.name} primaryColor={home.primaryColor} size="sm" />
                  </div>
                  <div style={{ background: 'var(--color-bg-elevated)', borderRadius: 8, padding: '0.375rem 0.75rem', textAlign: 'center', minWidth: 60 }}>
                    {isCompleted
                      ? <span style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '0.02em' }}>{m.homeScore}–{m.awayScore}</span>
                      : <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>vs</span>
                    }
                  </div>
                  <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <TeamBadge name={away.name} primaryColor={away.primaryColor} size="sm" />
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>{away.name}</span>
                  </div>
                  <Badge variant={getStatusVariant(m.status)} size="sm">{m.status === 'Completed' ? 'FT' : m.status}</Badge>
                </div>
                <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>
                  <Calendar size={11} />
                  <span>{formatDate(m.scheduledAt, { weekday: 'short', day: 'numeric', month: 'short' })} · {formatTime(m.scheduledAt)}</span>
                  {m.venue && <span>· {m.venue}</span>}
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
