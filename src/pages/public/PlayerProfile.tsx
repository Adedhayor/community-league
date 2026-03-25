import { Link, useParams } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { getPlayer, getPlayerStat, getTeam, getTeamMatches, getMatchEvents } from '../../data/mock'
import { TeamBadge, Badge } from '../../components/ui'
import { formatDate } from '../../lib/utils'

export default function PlayerProfile() {
  const { leagueId, playerId } = useParams<{ leagueId: string; playerId: string }>()
  const player = getPlayer(playerId ?? '')
  const stats = getPlayerStat(playerId ?? '')
  const team = player ? getTeam(player.teamId) : null

  if (!player || !team) return <div style={{ padding: '4rem 1.5rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>Player not found.</div>

  const teamMatches = getTeamMatches(team.id).filter(m => m.status === 'Completed')
    .sort((a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime())
    .slice(0, 8)

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '2rem 1.5rem 4rem' }}>
      <Link to={`/leagues/${leagueId}/teams/${team.id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', color: 'var(--color-text-muted)', fontSize: '0.825rem', fontWeight: 500, textDecoration: 'none', marginBottom: '1.5rem' }}>
        <ChevronLeft size={15} />{team.name}
      </Link>

      {/* Player header */}
      <div style={{
        background: `linear-gradient(135deg, ${team.primaryColor}44 0%, var(--color-bg-surface) 70%)`,
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        padding: '2rem 1.5rem',
        marginBottom: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
        flexWrap: 'wrap',
      }}>
        {/* Avatar with jersey number */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%',
            background: team.primaryColor,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.75rem', fontWeight: 800, color: '#fff',
          }}>
            {player.firstName[0]}{player.lastName[0]}
          </div>
          {player.jerseyNumber != null && (
            <div style={{
              position: 'absolute', bottom: -4, right: -4,
              background: 'var(--color-accent)', color: '#000',
              width: 26, height: 26, borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.65rem', fontWeight: 800,
            }}>
              {player.jerseyNumber}
            </div>
          )}
        </div>
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '-0.03em' }}>
            {player.firstName} {player.lastName}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <TeamBadge name={team.name} primaryColor={team.primaryColor} size="sm" />
              <span style={{ fontSize: '0.825rem', color: 'var(--color-text-secondary)', fontWeight: 600 }}>{team.name}</span>
            </div>
            {player.position && <Badge variant="info" size="sm">{player.position}</Badge>}
            {player.nationality && <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{player.nationality}</span>}
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.75rem', marginBottom: '2rem' }}>
        {[
          { label: 'Goals', value: stats?.goals ?? 0, accent: true },
          { label: 'Assists', value: stats?.assists ?? 0 },
          { label: 'Appearances', value: stats?.appearances ?? 0 },
          { label: 'Yellow Cards', value: stats?.yellowCards ?? 0 },
          { label: 'Red Cards', value: stats?.redCards ?? 0 },
        ].map(({ label, value, accent }) => (
          <div key={label} style={{
            background: accent ? 'var(--color-accent-subtle)' : 'var(--color-bg-surface)',
            border: `1px solid ${accent ? 'rgba(245,158,11,0.3)' : 'var(--color-border)'}`,
            borderRadius: 'var(--radius-lg)',
            padding: '1rem 1.25rem',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: accent ? 'var(--color-accent)' : 'var(--color-text-primary)', letterSpacing: '-0.04em', lineHeight: 1 }}>{value}</div>
            <div style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: '0.375rem' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Match log */}
      {teamMatches.length > 0 && (
        <>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', margin: '0 0 1rem' }}>Match Log</h2>
          <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
            {teamMatches.map((m, idx) => {
              const events = getMatchEvents(m.id)
              const playerGoals = events.filter(e => e.playerId === playerId && e.eventType === 'Goal' && !e.isOwnGoal).length
              const playerAssists = events.filter(e => e.secondaryPlayerId === playerId && e.eventType === 'Goal').length
              const isHome = m.homeTeamId === team.id
              const opponentId = isHome ? m.awayTeamId : m.homeTeamId
              const opponent = getTeam(opponentId)
              const teamScore = isHome ? m.homeScore : m.awayScore
              const opponentScore = isHome ? m.awayScore : m.homeScore
              const result = teamScore > opponentScore ? 'W' : teamScore < opponentScore ? 'L' : 'D'
              const resultColors = { W: 'var(--color-success)', D: 'var(--color-text-muted)', L: 'var(--color-danger)' }

              return (
                <div key={m.id} style={{
                  display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1.25rem',
                  borderBottom: idx < teamMatches.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
                  transition: 'background var(--transition-fast)',
                }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-bg-elevated)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <span style={{ fontWeight: 800, fontSize: '0.875rem', color: resultColors[result], width: 16 }}>{result}</span>
                  <span style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--color-text-secondary)', minWidth: 48 }}>{teamScore}–{opponentScore}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flex: 1 }}>
                    {opponent && <TeamBadge name={opponent.name} primaryColor={opponent.primaryColor} size="sm" />}
                    <span style={{ fontSize: '0.825rem', color: 'var(--color-text-primary)', fontWeight: 500 }}>vs {opponent?.name}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {playerGoals > 0 && <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-accent)' }}>⚽ {playerGoals}</span>}
                    {playerAssists > 0 && <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-secondary)' }}>🅰 {playerAssists}</span>}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{formatDate(m.scheduledAt, { day: 'numeric', month: 'short' })}</span>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
