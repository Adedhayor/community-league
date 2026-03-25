import { Link, useParams } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { getLeague, getStandings, getTeam } from '../../data/mock'
import { FormDots, TeamBadge } from '../../components/ui'
import { goalDiffDisplay } from '../../lib/utils'

export default function FullStandings() {
  const { leagueId } = useParams<{ leagueId: string }>()
  const league = getLeague()
  const standings = getStandings()

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1.5rem 4rem' }}>
      <Link to={`/leagues/${leagueId}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', color: 'var(--color-text-muted)', fontSize: '0.825rem', fontWeight: 500, textDecoration: 'none', marginBottom: '1.5rem' }}>
        <ChevronLeft size={15} />{league.name}
      </Link>
      <h1 style={{ margin: '0 0 1.5rem', fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '-0.03em' }}>League Table</h1>

      <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                {['#', 'Team', 'P', 'W', 'D', 'L', 'GF', 'GA', 'GD', 'PTS', 'Form'].map(h => (
                  <th key={h} style={{ padding: '0.75rem 1rem', textAlign: h === '#' || h === 'Team' ? 'left' : 'center', fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {standings.map((s, idx) => {
                const team = getTeam(s.teamId)
                if (!team) return null
                const isTop = idx === 0
                return (
                  <tr key={s.teamId} style={{ borderBottom: '1px solid var(--color-border-subtle)', background: isTop ? 'rgba(245,158,11,0.06)' : 'transparent', transition: 'background var(--transition-fast)' }}
                    onMouseEnter={e => { if (!isTop) e.currentTarget.style.background = 'var(--color-bg-elevated)' }}
                    onMouseLeave={e => { e.currentTarget.style.background = isTop ? 'rgba(245,158,11,0.06)' : 'transparent' }}
                  >
                    <td style={{ padding: '0.75rem 1rem', fontWeight: isTop ? 700 : 500, color: isTop ? 'var(--color-accent)' : 'var(--color-text-muted)', fontSize: '0.875rem' }}>{idx + 1}</td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <Link to={`/leagues/${leagueId}/teams/${team.id}`} style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', textDecoration: 'none' }}>
                        <TeamBadge name={team.name} primaryColor={team.primaryColor} size="sm" />
                        <span style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--color-text-primary)' }}>{team.name}</span>
                      </Link>
                    </td>
                    {[s.played, s.won, s.drawn, s.lost, s.goalsFor, s.goalsAgainst].map((v, i) => (
                      <td key={i} style={{ padding: '0.75rem 1rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>{v}</td>
                    ))}
                    <td style={{ padding: '0.75rem 1rem', textAlign: 'center', fontSize: '0.875rem', fontWeight: 600, color: s.goalDifference > 0 ? 'var(--color-success)' : s.goalDifference < 0 ? 'var(--color-danger)' : 'var(--color-text-secondary)' }}>
                      {goalDiffDisplay(s.goalDifference)}
                    </td>
                    <td style={{ padding: '0.75rem 1rem', textAlign: 'center', fontSize: '0.95rem', fontWeight: 800, color: isTop ? 'var(--color-accent)' : 'var(--color-text-primary)' }}>{s.points}</td>
                    <td style={{ padding: '0.75rem 1rem' }}><div style={{ display: 'flex', justifyContent: 'center' }}><FormDots form={s.form} size="sm" /></div></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
