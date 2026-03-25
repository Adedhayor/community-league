import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, MapPin, User } from 'lucide-react'
import { getMatch, getMatchEvents, getTeam, getPlayer } from '../../data/mock'
import { TeamBadge, Badge } from '../../components/ui'
import { formatDate, formatTime } from '../../lib/utils'
import type { MatchEvent } from '../../types'

function EventIcon({ type }: { type: MatchEvent['eventType'] }) {
  if (type === 'Goal') return <span aria-label="Goal">⚽</span>
  if (type === 'YellowCard') return <span aria-label="Yellow card">🟨</span>
  if (type === 'RedCard') return <span aria-label="Red card">🟥</span>
  if (type === 'Substitution') return <span aria-label="Substitution">🔄</span>
  return null
}

export default function MatchDetail() {
  const { leagueId, matchId } = useParams<{ leagueId: string; matchId: string }>()
  const match = getMatch(matchId ?? '')
  const events = getMatchEvents(matchId ?? '')

  if (!match) return (
    <div style={{ padding: '4rem 1.5rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>Match not found.</div>
  )

  const homeTeam = getTeam(match.homeTeamId)
  const awayTeam = getTeam(match.awayTeamId)

  const statusVariant = match.status === 'Completed' ? 'success' : match.status === 'Live' ? 'danger' : 'neutral'
  const statusLabel = match.status === 'Completed' ? 'FT' : match.status === 'Live' ? 'LIVE' : match.status

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '2rem 1.5rem 4rem' }}>
      {/* Breadcrumb */}
      <Link to={`/leagues/${leagueId}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', color: 'var(--color-text-muted)', fontSize: '0.825rem', fontWeight: 500, textDecoration: 'none', marginBottom: '1.5rem' }}>
        <ChevronLeft size={15} />OPTIMUS League
      </Link>

      {/* Score card */}
      <div style={{
        background: 'var(--color-bg-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        padding: '2rem 1.5rem',
        marginBottom: '1.5rem',
        textAlign: 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          {/* Home team */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', flex: 1, minWidth: 100 }}>
            {homeTeam && <TeamBadge name={homeTeam.name} primaryColor={homeTeam.primaryColor} size="lg" />}
            <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--color-text-primary)', textAlign: 'center' }}>{homeTeam?.name}</span>
          </div>

          {/* Score */}
          <div style={{ textAlign: 'center' }}>
            {match.status === 'Live' && (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', background: 'var(--color-danger-subtle)', border: '1px solid var(--color-danger)', borderRadius: 'var(--radius-full)', padding: '0.25rem 0.75rem', marginBottom: '0.75rem' }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--color-danger)', display: 'inline-block', animation: 'pulse 1.5s ease-in-out infinite' }} />
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-danger)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Live</span>
              </div>
            )}
            <div style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', fontWeight: 900, color: 'var(--color-text-primary)', letterSpacing: '-0.04em', lineHeight: 1 }}>
              {match.status === 'Scheduled' ? '–' : `${match.homeScore}–${match.awayScore}`}
            </div>
            <div style={{ marginTop: '0.5rem' }}>
              {match.status !== 'Live' && <Badge variant={statusVariant} size="sm">{statusLabel}</Badge>}
            </div>
          </div>

          {/* Away team */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', flex: 1, minWidth: 100 }}>
            {awayTeam && <TeamBadge name={awayTeam.name} primaryColor={awayTeam.primaryColor} size="lg" />}
            <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--color-text-primary)', textAlign: 'center' }}>{awayTeam?.name}</span>
          </div>
        </div>

        {/* Date, venue, referee */}
        <div style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            {formatDate(match.scheduledAt, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })} · {formatTime(match.scheduledAt)}
          </span>
          {match.venue && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
              <MapPin size={11} />{match.venue}
            </div>
          )}
          {match.referee && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
              <User size={11} />Ref: {match.referee}
            </div>
          )}
        </div>
      </div>

      {/* Event timeline */}
      {events.length > 0 && (
        <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
          <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--color-border)' }}>
            <h2 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>Match Events</h2>
          </div>
          <div style={{ padding: '0.5rem 0' }}>
            {events.map(ev => {
              const team = getTeam(ev.teamId)
              const player = ev.playerId ? getPlayer(ev.playerId) : null
              const secondary = ev.secondaryPlayerId ? getPlayer(ev.secondaryPlayerId) : null
              const isHome = ev.teamId === match.homeTeamId

              return (
                <div key={ev.id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.625rem 1.25rem',
                  gap: '0.75rem',
                  borderLeft: `3px solid ${team?.primaryColor ?? 'var(--color-border)'}`,
                  marginLeft: isHome ? 0 : 'auto',
                  flexDirection: isHome ? 'row' : 'row-reverse',
                  borderRadius: 0,
                }}>
                  <span style={{ fontSize: '1.1rem', flexShrink: 0 }}><EventIcon type={ev.eventType} /></span>
                  <span style={{
                    fontWeight: 700,
                    fontSize: '0.75rem',
                    color: 'var(--color-accent-text)',
                    background: 'var(--color-accent-subtle)',
                    borderRadius: 4,
                    padding: '1px 6px',
                    flexShrink: 0,
                  }}>
                    {ev.minute}'
                  </span>
                  <div style={{ flex: 1 }}>
                    {player && (
                      <span style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--color-text-primary)' }}>
                        {player.firstName} {player.lastName}
                        {ev.isOwnGoal && <span style={{ color: 'var(--color-danger)', fontSize: '0.75rem' }}> (OG)</span>}
                        {ev.isPenalty && <span style={{ color: 'var(--color-info)', fontSize: '0.75rem' }}> (P)</span>}
                      </span>
                    )}
                    {secondary && ev.eventType === 'Goal' && (
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                        Assist: {secondary.firstName} {secondary.lastName}
                      </div>
                    )}
                    {secondary && ev.eventType === 'Substitution' && (
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-success)' }}>
                        ↑ {secondary.firstName} {secondary.lastName}
                      </div>
                    )}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', flexShrink: 0 }}>{team?.name}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
