import { Link, useParams } from 'react-router-dom'
import { MapPin, ChevronLeft } from 'lucide-react'
import { getTeam, getTeamPlayers, getStandings, getPlayerStat } from '../../data/mock'
import { FormDots, Badge, TeamBadge } from '../../components/ui'

export default function TeamProfile() {
  const { leagueId, teamId } = useParams<{ leagueId: string; teamId: string }>()
  const team = getTeam(teamId ?? '')
  const players = getTeamPlayers(teamId ?? '')
  const standings = getStandings()
  const standing = standings.find(s => s.teamId === teamId)

  if (!team) return <div style={{ padding: '4rem 1.5rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>Team not found.</div>

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1.5rem 4rem' }}>
      <Link to={`/leagues/${leagueId}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', color: 'var(--color-text-muted)', fontSize: '0.825rem', fontWeight: 500, textDecoration: 'none', marginBottom: '1.5rem' }}>
        <ChevronLeft size={15} />Back to league
      </Link>

      {/* Team header */}
      <div style={{
        background: `linear-gradient(135deg, ${team.primaryColor}44 0%, var(--color-bg-surface) 70%)`,
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        padding: '2rem 1.5rem',
        marginBottom: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1.25rem',
        flexWrap: 'wrap',
      }}>
        <TeamBadge name={team.name} primaryColor={team.primaryColor} size="lg" />
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '-0.03em' }}>{team.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
            {team.homeGround && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.325rem', color: 'var(--color-text-secondary)', fontSize: '0.825rem' }}>
                <MapPin size={13} />{team.homeGround}
              </div>
            )}
            {team.founded && <span style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>Est. {team.founded}</span>}
            <Badge variant="success" size="sm">{team.status}</Badge>
          </div>
          {team.description && <p style={{ margin: '0.625rem 0 0', color: 'var(--color-text-secondary)', fontSize: '0.875rem', lineHeight: 1.5 }}>{team.description}</p>}
        </div>
        {standing && (
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            {[
              { label: 'PTS', value: standing.points, accent: true },
              { label: 'P', value: standing.played },
              { label: 'W', value: standing.won },
              { label: 'GF', value: standing.goalsFor },
            ].map(({ label, value, accent }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: accent ? 'var(--color-accent)' : 'var(--color-text-primary)', letterSpacing: '-0.03em' }}>{value}</div>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Form */}
      {standing && standing.form.length > 0 && (
        <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1rem 1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Form</span>
          <FormDots form={standing.form} size="md" />
        </div>
      )}

      {/* Squad */}
      <h2 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', margin: '0 0 1rem' }}>Squad ({players.length})</h2>
      <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: '2rem' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 480 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                {['#', 'Player', 'Position', 'Goals', 'Assists', 'Apps', 'Status'].map(h => (
                  <th key={h} style={{ padding: '0.625rem 1rem', textAlign: h === '#' || h === 'Goals' || h === 'Assists' || h === 'Apps' ? 'center' : 'left', fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {players.map((p, idx) => {
                const stats = getPlayerStat(p.id)
                return (
                  <tr key={p.id} style={{ borderBottom: idx < players.length - 1 ? '1px solid var(--color-border-subtle)' : 'none', transition: 'background var(--transition-fast)' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-bg-elevated)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <td style={{ padding: '0.625rem 1rem', textAlign: 'center', fontWeight: 700, fontSize: '0.875rem', color: 'var(--color-accent)' }}>{p.jerseyNumber ?? '–'}</td>
                    <td style={{ padding: '0.625rem 1rem' }}>
                      <Link to={`/leagues/${leagueId}/players/${p.id}`} style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--color-text-primary)', textDecoration: 'none' }}
                        onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-accent)')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-text-primary)')}
                      >
                        {p.firstName} {p.lastName}
                      </Link>
                    </td>
                    <td style={{ padding: '0.625rem 1rem', fontSize: '0.825rem', color: 'var(--color-text-secondary)' }}>{p.position ?? '–'}</td>
                    <td style={{ padding: '0.625rem 1rem', textAlign: 'center', fontWeight: 700, fontSize: '0.875rem', color: stats?.goals ? 'var(--color-accent)' : 'var(--color-text-secondary)' }}>{stats?.goals ?? 0}</td>
                    <td style={{ padding: '0.625rem 1rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>{stats?.assists ?? 0}</td>
                    <td style={{ padding: '0.625rem 1rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>{stats?.appearances ?? 0}</td>
                    <td style={{ padding: '0.625rem 1rem' }}>
                      <Badge variant={p.status === 'Active' ? 'success' : p.status === 'Suspended' ? 'danger' : 'neutral'} size="sm">{p.status}</Badge>
                    </td>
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
