import { Link, useParams } from 'react-router-dom'
import { Edit, CheckCircle } from 'lucide-react'
import { getMatch, getMatchEvents, getTeam, getPlayer } from '../../data/mock'
import { TeamBadge } from '../../components/ui'

export default function PostMatch() {
  const { leagueId, matchId } = useParams<{ leagueId: string; matchId: string }>()
  const match = getMatch(matchId ?? 'm-001')
  const events = getMatchEvents(matchId ?? 'm-001')

  if (!match) return <div style={{ color: 'var(--color-text-primary)', padding: '2rem' }}>Match not found</div>

  const homeTeam = getTeam(match.homeTeamId)
  const awayTeam = getTeam(match.awayTeamId)
  const goals = events.filter(e => e.eventType === 'Goal')
  const cards = events.filter(e => e.eventType === 'YellowCard' || e.eventType === 'RedCard')
  const subs = events.filter(e => e.eventType === 'Substitution')

  return (
    <div style={{ background: 'var(--color-bg-primary)', minHeight: '100vh', padding: '2rem 1rem 4rem' }}>
      <div style={{ maxWidth: 560, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Final score */}
        <div style={{
          background: 'var(--color-success-subtle)',
          border: '1px solid var(--color-success)',
          borderRadius: 'var(--radius-xl)', padding: '2rem 1.5rem', textAlign: 'center',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <CheckCircle size={18} color="var(--color-success)" />
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-success)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Match Complete</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              {homeTeam && <TeamBadge name={homeTeam.name} primaryColor={homeTeam.primaryColor} size="lg" />}
              <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>{homeTeam?.name}</span>
            </div>
            <div style={{ fontSize: '3rem', fontWeight: 900, color: 'var(--color-text-primary)', letterSpacing: '-0.04em' }}>
              {match.homeScore}–{match.awayScore}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              {awayTeam && <TeamBadge name={awayTeam.name} primaryColor={awayTeam.primaryColor} size="lg" />}
              <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>{awayTeam?.name}</span>
            </div>
          </div>
        </div>

        {/* Summary stats */}
        <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', textAlign: 'center' }}>
          {[
            { label: 'Goals', value: goals.length },
            { label: 'Cards', value: cards.length },
            { label: 'Subs', value: subs.length },
          ].map(({ label, value }) => (
            <div key={label}>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '-0.03em' }}>{value}</div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: '0.25rem' }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Goal scorers */}
        {goals.length > 0 && (
          <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
            <div style={{ padding: '0.875rem 1.25rem', borderBottom: '1px solid var(--color-border)' }}>
              <h3 style={{ margin: 0, fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>Goals</h3>
            </div>
            {goals.map((ev, idx) => {
              const player = ev.playerId ? getPlayer(ev.playerId) : null
              const team = getTeam(ev.teamId)
              return (
                <div key={ev.id} style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', padding: '0.625rem 1.25rem', borderBottom: idx < goals.length - 1 ? '1px solid var(--color-border-subtle)' : 'none' }}>
                  <span>⚽</span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-accent-text)', background: 'var(--color-accent-subtle)', borderRadius: 4, padding: '1px 5px' }}>{ev.minute}'</span>
                  <span style={{ flex: 1, fontSize: '0.875rem', color: 'var(--color-text-primary)', fontWeight: 600 }}>
                    {player?.firstName} {player?.lastName}
                    {ev.isOwnGoal && <span style={{ color: 'var(--color-danger)', fontSize: '0.75rem' }}> (OG)</span>}
                    {ev.isPenalty && <span style={{ color: 'var(--color-info)', fontSize: '0.75rem' }}> (P)</span>}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{team?.name}</span>
                </div>
              )
            })}
          </div>
        )}

        {/* Actions */}
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link to={`/dashboard/leagues/${leagueId}/matches/${matchId}/live`} style={{
            flex: 1, padding: '0.75rem',
            background: 'var(--color-bg-elevated)', color: 'var(--color-text-secondary)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)', fontWeight: 600, fontSize: '0.875rem',
            textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.375rem',
          }}>
            <Edit size={15} />Edit Events
          </Link>
          <button style={{
            flex: 1, padding: '0.75rem',
            background: 'var(--color-success)', color: '#fff',
            border: 'none', borderRadius: 'var(--radius-md)',
            fontWeight: 700, fontSize: '0.875rem', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.375rem',
            fontFamily: 'var(--font-body)',
          }}>
            <CheckCircle size={15} />Publish Results
          </button>
        </div>
      </div>
    </div>
  )
}
