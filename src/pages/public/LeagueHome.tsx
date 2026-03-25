import { Link, useParams } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { MapPin, Calendar, ChevronRight } from 'lucide-react'
import { getLeague, getTeams, getStandings, getMatches, getTopScorers, getTeam } from '../../data/mock'
import { FormDots, TeamBadge, Badge } from '../../components/ui'
import { formatDate, formatTime, goalDiffDisplay } from '../../lib/utils'

type SortKey = 'points' | 'goalDifference' | 'goalsFor' | 'played' | 'won'

export default function LeagueHome() {
  const { leagueId } = useParams<{ leagueId: string }>()
  const [sortKey, setSortKey] = useState<SortKey>('points')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  const league = getLeague()
  const teams = getTeams()
  const standings = getStandings()
  const allMatches = getMatches()
  const topScorers = getTopScorers(5)

  const completedMatches = allMatches.filter(m => m.status === 'Completed')
    .sort((a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime())
    .slice(0, 5)

  const upcomingMatches = allMatches.filter(m => m.status === 'Scheduled')
    .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime())
    .slice(0, 5)

  const sortedStandings = useMemo(() => {
    return [...standings].sort((a, b) => {
      const diff = (b[sortKey] as number) - (a[sortKey] as number)
      return sortDir === 'desc' ? diff : -diff
    })
  }, [standings, sortKey, sortDir])

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === 'desc' ? 'asc' : 'desc')
    else { setSortKey(key); setSortDir('desc') }
  }

  const thStyle = (key: SortKey): React.CSSProperties => ({
    padding: '0.625rem 0.75rem',
    textAlign: 'right' as const,
    fontSize: '0.7rem',
    fontWeight: 700,
    color: sortKey === key ? 'var(--color-accent-text)' : 'var(--color-text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    userSelect: 'none',
  })

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 0 4rem' }}>
      {/* League header banner */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(120,53,15,0.5) 0%, rgba(17,24,39,0.95) 60%)',
        borderBottom: '1px solid var(--color-border)',
        padding: '2.5rem 1.5rem 2rem',
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <div style={{ width: 72, height: 72, borderRadius: 16, background: 'linear-gradient(135deg, var(--color-accent), #d97706)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <span style={{ fontSize: '1.75rem' }}>🏆</span>
            </div>
            <div style={{ flex: 1 }}>
              <h1 style={{ margin: 0, fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '-0.03em' }}>{league.name}</h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: 'var(--color-text-secondary)', fontSize: '0.825rem' }}>
                  <MapPin size={13} /><span>{league.location}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: 'var(--color-text-secondary)', fontSize: '0.825rem' }}>
                  <Calendar size={13} />
                  <span>{formatDate(league.startDate, { month: 'short', year: 'numeric' })} – {league.endDate ? formatDate(league.endDate, { month: 'short', year: 'numeric' }) : 'Ongoing'}</span>
                </div>
                <Badge variant="success" size="sm">{league.status}</Badge>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-accent)', letterSpacing: '-0.03em' }}>{teams.length}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Teams</div>
              </div>
              <div style={{ width: 1, background: 'var(--color-border)' }} />
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-accent)', letterSpacing: '-0.03em' }}>{completedMatches.length}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Played</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '2rem 1.5rem' }}>
        {/* Top scorers quick strip */}
        {topScorers.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', overflowX: 'auto', paddingBottom: 4 }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>Top Scorer</span>
            {topScorers.slice(0, 3).map((s) => (
              <Link key={s.player.id} to={`/leagues/${leagueId}/players/${s.player.id}`} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-full)', padding: '0.375rem 0.875rem 0.375rem 0.5rem', flexShrink: 0, transition: 'border-color var(--transition-fast)' }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--color-accent)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--color-border)')}
              >
                <TeamBadge name={s.team.name} primaryColor={s.team.primaryColor} size="sm" />
                <span style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>{s.player.firstName} {s.player.lastName}</span>
                <span style={{ fontSize: '0.825rem', fontWeight: 800, color: 'var(--color-accent)' }}>{s.goals}⚽</span>
              </Link>
            ))}
          </div>
        )}

        {/* Standings Table */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.125rem', fontWeight: 700, color: 'var(--color-text-primary)', letterSpacing: '-0.02em' }}>League Table</h2>
            <Link to={`/leagues/${leagueId}/standings`} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-accent)', fontSize: '0.825rem', fontWeight: 600, textDecoration: 'none' }}>
              Full standings <ChevronRight size={14} />
            </Link>
          </div>
          <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 560 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <th style={{ padding: '0.625rem 0.75rem', textAlign: 'left', fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', width: 32 }}>#</th>
                    <th style={{ padding: '0.625rem 0.75rem', textAlign: 'left', fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Team</th>
                    <th style={thStyle('played')} onClick={() => handleSort('played')}>P</th>
                    <th style={thStyle('won')} onClick={() => handleSort('won')}>W</th>
                    <th style={{ ...thStyle('goalDifference'), display: 'none' } as React.CSSProperties} className="hide-sm" onClick={() => handleSort('goalDifference')}>D</th>
                    <th style={{ padding: '0.625rem 0.75rem', textAlign: 'right', fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>D</th>
                    <th style={{ padding: '0.625rem 0.75rem', textAlign: 'right', fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>L</th>
                    <th style={thStyle('goalsFor')} onClick={() => handleSort('goalsFor')}>GF</th>
                    <th style={{ padding: '0.625rem 0.75rem', textAlign: 'right', fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>GA</th>
                    <th style={thStyle('goalDifference')} onClick={() => handleSort('goalDifference')}>GD</th>
                    <th style={thStyle('points')} onClick={() => handleSort('points')}>PTS</th>
                    <th style={{ padding: '0.625rem 0.75rem', textAlign: 'center', fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Form</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedStandings.map((s, idx) => {
                    const team = getTeam(s.teamId)
                    if (!team) return null
                    const isTop = idx === 0
                    return (
                      <tr key={s.teamId} style={{
                        borderBottom: '1px solid var(--color-border-subtle)',
                        background: isTop ? 'rgba(245,158,11,0.06)' : 'transparent',
                        transition: 'background var(--transition-fast)',
                      }}
                        onMouseEnter={e => { if (!isTop) e.currentTarget.style.background = 'var(--color-bg-elevated)' }}
                        onMouseLeave={e => { e.currentTarget.style.background = isTop ? 'rgba(245,158,11,0.06)' : 'transparent' }}
                      >
                        <td style={{ padding: '0.625rem 0.75rem', color: isTop ? 'var(--color-accent)' : 'var(--color-text-muted)', fontWeight: isTop ? 700 : 500, fontSize: '0.825rem', width: 32 }}>{idx + 1}</td>
                        <td style={{ padding: '0.625rem 0.75rem' }}>
                          <Link to={`/leagues/${leagueId}/teams/${team.id}`} style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', textDecoration: 'none' }}>
                            <TeamBadge name={team.name} primaryColor={team.primaryColor} size="sm" />
                            <span style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--color-text-primary)', whiteSpace: 'nowrap' }}>{team.name}</span>
                          </Link>
                        </td>
                        <td style={{ padding: '0.625rem 0.75rem', textAlign: 'right', fontSize: '0.825rem', color: 'var(--color-text-secondary)' }}>{s.played}</td>
                        <td style={{ padding: '0.625rem 0.75rem', textAlign: 'right', fontSize: '0.825rem', color: 'var(--color-text-secondary)' }}>{s.won}</td>
                        <td style={{ padding: '0.625rem 0.75rem', textAlign: 'right', fontSize: '0.825rem', color: 'var(--color-text-secondary)' }}>{s.drawn}</td>
                        <td style={{ padding: '0.625rem 0.75rem', textAlign: 'right', fontSize: '0.825rem', color: 'var(--color-text-secondary)' }}>{s.lost}</td>
                        <td style={{ padding: '0.625rem 0.75rem', textAlign: 'right', fontSize: '0.825rem', color: 'var(--color-text-secondary)' }}>{s.goalsFor}</td>
                        <td style={{ padding: '0.625rem 0.75rem', textAlign: 'right', fontSize: '0.825rem', color: 'var(--color-text-secondary)' }}>{s.goalsAgainst}</td>
                        <td style={{ padding: '0.625rem 0.75rem', textAlign: 'right', fontSize: '0.825rem', color: s.goalDifference > 0 ? 'var(--color-success)' : s.goalDifference < 0 ? 'var(--color-danger)' : 'var(--color-text-secondary)', fontWeight: 600 }}>
                          {goalDiffDisplay(s.goalDifference)}
                        </td>
                        <td style={{ padding: '0.625rem 0.75rem', textAlign: 'right', fontSize: '0.9rem', fontWeight: 800, color: isTop ? 'var(--color-accent)' : 'var(--color-text-primary)' }}>{s.points}</td>
                        <td style={{ padding: '0.625rem 0.75rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <FormDots form={s.form} size="sm" />
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Results + Fixtures split */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
          {/* Recent results */}
          <div>
            <h2 style={{ margin: '0 0 1rem', fontSize: '1.125rem', fontWeight: 700, color: 'var(--color-text-primary)', letterSpacing: '-0.02em' }}>Recent Results</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {completedMatches.map(m => {
                const home = getTeam(m.homeTeamId)
                const away = getTeam(m.awayTeamId)
                if (!home || !away) return null
                return (
                  <Link key={m.id} to={`/leagues/${leagueId}/matches/${m.id}`} style={{ textDecoration: 'none' }}>
                    <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.625rem', transition: 'border-color var(--transition-fast)' }}
                      onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--color-accent)')}
                      onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--color-border)')}
                    >
                      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'flex-end' }}>
                        <span style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--color-text-primary)', textAlign: 'right' }}>{home.name}</span>
                        <TeamBadge name={home.name} primaryColor={home.primaryColor} size="sm" />
                      </div>
                      <div style={{ background: 'var(--color-bg-elevated)', borderRadius: 6, padding: '0.25rem 0.625rem', textAlign: 'center', minWidth: 52 }}>
                        <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '0.04em' }}>{m.homeScore}–{m.awayScore}</span>
                      </div>
                      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <TeamBadge name={away.name} primaryColor={away.primaryColor} size="sm" />
                        <span style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>{away.name}</span>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Upcoming fixtures */}
          <div>
            <h2 style={{ margin: '0 0 1rem', fontSize: '1.125rem', fontWeight: 700, color: 'var(--color-text-primary)', letterSpacing: '-0.02em' }}>Upcoming Fixtures</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {upcomingMatches.map(m => {
                const home = getTeam(m.homeTeamId)
                const away = getTeam(m.awayTeamId)
                if (!home || !away) return null
                return (
                  <div key={m.id} style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '0.75rem 1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'flex-end' }}>
                        <span style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--color-text-primary)', textAlign: 'right' }}>{home.name}</span>
                        <TeamBadge name={home.name} primaryColor={home.primaryColor} size="sm" />
                      </div>
                      <div style={{ background: 'var(--color-bg-elevated)', borderRadius: 6, padding: '0.25rem 0.625rem', textAlign: 'center', minWidth: 52 }}>
                        <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>vs</span>
                      </div>
                      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <TeamBadge name={away.name} primaryColor={away.primaryColor} size="sm" />
                        <span style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>{away.name}</span>
                      </div>
                    </div>
                    <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                      <Calendar size={11} color="var(--color-text-muted)" />
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                        {formatDate(m.scheduledAt, { weekday: 'short', day: 'numeric', month: 'short' })} · {formatTime(m.scheduledAt)}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Top Scorers preview */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.125rem', fontWeight: 700, color: 'var(--color-text-primary)', letterSpacing: '-0.02em' }}>Top Scorers</h2>
          </div>
          <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
            {topScorers.map((s, idx) => (
              <Link key={s.player.id} to={`/leagues/${leagueId}/players/${s.player.id}`} style={{ textDecoration: 'none' }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '0.875rem',
                  padding: '0.75rem 1.25rem',
                  borderBottom: idx < topScorers.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
                  transition: 'background var(--transition-fast)',
                }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-bg-elevated)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <span style={{ width: 24, fontWeight: 800, color: idx === 0 ? 'var(--color-accent)' : 'var(--color-text-muted)', fontSize: '0.875rem' }}>{idx + 1}</span>
                  <TeamBadge name={s.team.name} primaryColor={s.team.primaryColor} size="sm" />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--color-text-primary)' }}>{s.player.firstName} {s.player.lastName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{s.team.name}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 800, fontSize: '1.25rem', color: idx === 0 ? 'var(--color-accent)' : 'var(--color-text-primary)', letterSpacing: '-0.02em' }}>{s.goals}</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Goals</div>
                  </div>
                  {s.assists > 0 && (
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--color-text-secondary)', letterSpacing: '-0.02em' }}>{s.assists}</div>
                      <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Ast</div>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
