import { useReducer } from 'react'
import { useParams } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { getMatch, getTeam, getTeamPlayers } from '../../data/mock'
import { TeamBadge } from '../../components/ui'

type EventType = 'Goal' | 'YellowCard' | 'RedCard' | 'Substitution'

interface LoggedEvent {
  id: string
  type: EventType
  teamId: string
  playerId: string
  playerName: string
  teamName: string
  minute: number
  isOwnGoal?: boolean
  isPenalty?: boolean
}

interface State {
  events: LoggedEvent[]
  homeScore: number
  awayScore: number
  selectedType: EventType | null
  selectedTeamId: string | null
  selectedPlayerId: string | null
  minute: number
  isOwnGoal: boolean
  isPenalty: boolean
}

type Action =
  | { type: 'SET_EVENT_TYPE'; payload: EventType }
  | { type: 'SET_TEAM'; payload: string }
  | { type: 'SET_PLAYER'; payload: string }
  | { type: 'SET_MINUTE'; payload: number }
  | { type: 'TOGGLE_OWN_GOAL' }
  | { type: 'TOGGLE_PENALTY' }
  | { type: 'LOG_EVENT'; payload: LoggedEvent }
  | { type: 'DELETE_EVENT'; payload: string }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_EVENT_TYPE':
      return { ...state, selectedType: action.payload, selectedPlayerId: null, isOwnGoal: false, isPenalty: false }
    case 'SET_TEAM':
      return { ...state, selectedTeamId: action.payload, selectedPlayerId: null }
    case 'SET_PLAYER':
      return { ...state, selectedPlayerId: action.payload }
    case 'SET_MINUTE':
      return { ...state, minute: Math.max(1, Math.min(120, action.payload)) }
    case 'TOGGLE_OWN_GOAL':
      return { ...state, isOwnGoal: !state.isOwnGoal }
    case 'TOGGLE_PENALTY':
      return { ...state, isPenalty: !state.isPenalty }
    case 'LOG_EVENT': {
      const ev = action.payload
      let homeScore = state.homeScore
      let awayScore = state.awayScore
      // Count goals
      const events = [...state.events, ev]
      if (ev.type === 'Goal') {
        const isHomeTeam = ev.teamId === homeTeamIdRef
        if (ev.isOwnGoal) {
          if (isHomeTeam) { awayScore++ } else { homeScore++ }
        } else {
          if (isHomeTeam) { homeScore++ } else { awayScore++ }
        }
      }
      return { ...state, events, homeScore, awayScore, selectedPlayerId: null, isOwnGoal: false, isPenalty: false }
    }
    case 'DELETE_EVENT': {
      return { ...state, events: state.events.filter(e => e.id !== action.payload) }
    }
    default:
      return state
  }
}

// Hacky but works for demo — stores homeTeamId ref for score calculation
let homeTeamIdRef = ''

const eventTypes: { type: EventType; emoji: string; label: string }[] = [
  { type: 'Goal', emoji: '⚽', label: 'Goal' },
  { type: 'YellowCard', emoji: '🟨', label: 'Yellow' },
  { type: 'RedCard', emoji: '🟥', label: 'Red' },
  { type: 'Substitution', emoji: '🔄', label: 'Sub' },
]

export default function EventLogger() {
  const { matchId } = useParams<{ matchId: string }>()
  const match = getMatch(matchId ?? 'm-001')
  const homeTeam = match ? getTeam(match.homeTeamId) : null
  const awayTeam = match ? getTeam(match.awayTeamId) : null
  const homePlayers = homeTeam ? getTeamPlayers(homeTeam.id) : []
  const awayPlayers = awayTeam ? getTeamPlayers(awayTeam.id) : []

  if (homeTeam) homeTeamIdRef = homeTeam.id

  const [state, dispatch] = useReducer(reducer, {
    events: [],
    homeScore: match?.homeScore ?? 0,
    awayScore: match?.awayScore ?? 0,
    selectedType: null,
    selectedTeamId: null,
    selectedPlayerId: null,
    minute: 45,
    isOwnGoal: false,
    isPenalty: false,
  })

  const selectedTeamPlayers = state.selectedTeamId === homeTeam?.id ? homePlayers : awayPlayers
  const selectedPlayer = selectedTeamPlayers.find(p => p.id === state.selectedPlayerId)
  const selectedTeam = state.selectedTeamId ? (state.selectedTeamId === homeTeam?.id ? homeTeam : awayTeam) : null

  const canLog = state.selectedType && state.selectedTeamId && state.selectedPlayerId

  const handleLog = () => {
    if (!canLog || !selectedPlayer || !selectedTeam) return
    const ev: LoggedEvent = {
      id: `ev-${Date.now()}`,
      type: state.selectedType!,
      teamId: state.selectedTeamId!,
      playerId: state.selectedPlayerId!,
      playerName: `${selectedPlayer.firstName} ${selectedPlayer.lastName}`,
      teamName: selectedTeam.name,
      minute: state.minute,
      isOwnGoal: state.isOwnGoal,
      isPenalty: state.isPenalty,
    }
    dispatch({ type: 'LOG_EVENT', payload: ev })
  }

  const previewText = canLog && selectedPlayer
    ? `${state.selectedType === 'Goal' ? '⚽' : state.selectedType === 'YellowCard' ? '🟨' : state.selectedType === 'RedCard' ? '🟥' : '🔄'} Log ${state.selectedType} — #${selectedPlayer.jerseyNumber} ${selectedPlayer.lastName} · ${state.minute}'`
    : 'Select event type, team, and player'

  return (
    <div style={{ background: 'var(--color-bg-primary)', minHeight: '100vh', padding: '0 0 4rem' }}>
      {/* Live score card — pinned */}
      <div style={{ background: 'var(--color-bg-surface)', borderBottom: '1px solid var(--color-border)', padding: '1rem 1.5rem', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          {/* LIVE badge */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.625rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', background: 'var(--color-danger-subtle)', border: '1px solid var(--color-danger)', borderRadius: 'var(--radius-full)', padding: '0.2rem 0.75rem' }}>
              <span className="live-dot" style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--color-danger)', display: 'inline-block', animation: 'livePulse 1.5s ease-in-out infinite' }} />
              <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--color-danger)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Live</span>
            </div>
          </div>
          {/* Teams + score */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'flex-end' }}>
              {homeTeam && <TeamBadge name={homeTeam.name} primaryColor={homeTeam.primaryColor} size="sm" />}
              <span style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--color-text-primary)', textAlign: 'right' }}>{homeTeam?.name}</span>
            </div>
            <div style={{ background: 'var(--color-bg-elevated)', borderRadius: 8, padding: '0.375rem 1rem', textAlign: 'center', minWidth: 72 }}>
              <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', lineHeight: 1 }}>
                {state.homeScore}–{state.awayScore}
              </div>
            </div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {awayTeam && <TeamBadge name={awayTeam.name} primaryColor={awayTeam.primaryColor} size="sm" />}
              <span style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--color-text-primary)' }}>{awayTeam?.name}</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 560, margin: '0 auto', padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {/* Event type selector */}
        <div>
          <p style={{ margin: '0 0 0.625rem', fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Event Type</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
            {eventTypes.map(({ type, emoji, label }) => (
              <button key={type} onClick={() => dispatch({ type: 'SET_EVENT_TYPE', payload: type })} style={{
                padding: '0.875rem 0.5rem',
                background: state.selectedType === type ? 'var(--color-accent-subtle)' : 'var(--color-bg-surface)',
                border: `1px solid ${state.selectedType === type ? 'var(--color-accent)' : 'var(--color-border)'}`,
                borderRadius: 'var(--radius-md)', cursor: 'pointer',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.375rem',
                transition: 'all var(--transition-fast)',
                fontFamily: 'var(--font-body)',
              }}>
                <span style={{ fontSize: '1.375rem' }}>{emoji}</span>
                <span style={{ fontSize: '0.72rem', fontWeight: 600, color: state.selectedType === type ? 'var(--color-accent-text)' : 'var(--color-text-secondary)' }}>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Team selector */}
        <div>
          <p style={{ margin: '0 0 0.625rem', fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Team</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            {[homeTeam, awayTeam].filter(Boolean).map(team => team && (
              <button key={team.id} onClick={() => dispatch({ type: 'SET_TEAM', payload: team.id })} style={{
                padding: '0.75rem',
                background: state.selectedTeamId === team.id ? `${team.primaryColor}20` : 'var(--color-bg-surface)',
                border: `2px solid ${state.selectedTeamId === team.id ? team.primaryColor : 'var(--color-border)'}`,
                borderRadius: 'var(--radius-md)', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '0.625rem',
                transition: 'all var(--transition-fast)',
                fontFamily: 'var(--font-body)',
              }}>
                <TeamBadge name={team.name} primaryColor={team.primaryColor} size="sm" />
                <span style={{ fontWeight: 600, fontSize: '0.825rem', color: 'var(--color-text-primary)' }}>{team.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Player picker */}
        {state.selectedTeamId && (
          <div>
            <p style={{ margin: '0 0 0.625rem', fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Player</p>
            <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: 4 }}>
              {selectedTeamPlayers.map(p => (
                <button key={p.id} onClick={() => dispatch({ type: 'SET_PLAYER', payload: p.id })} style={{
                  padding: '0.5rem 0.75rem',
                  background: state.selectedPlayerId === p.id ? 'var(--color-accent)' : 'var(--color-bg-surface)',
                  border: `1px solid ${state.selectedPlayerId === p.id ? 'var(--color-accent)' : 'var(--color-border)'}`,
                  borderRadius: 'var(--radius-full)', cursor: 'pointer',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
                  flexShrink: 0, minWidth: 52,
                  transition: 'all var(--transition-fast)',
                  fontFamily: 'var(--font-body)',
                }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 800, color: state.selectedPlayerId === p.id ? '#000' : 'var(--color-accent-text)' }}>#{p.jerseyNumber}</span>
                  <span style={{ fontSize: '0.65rem', fontWeight: 600, color: state.selectedPlayerId === p.id ? '#000' : 'var(--color-text-secondary)', whiteSpace: 'nowrap' }}>{p.lastName}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Minute + flags */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div>
            <p style={{ margin: '0 0 0.625rem', fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Minute</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '0.25rem 0.5rem' }}>
              <button onClick={() => dispatch({ type: 'SET_MINUTE', payload: state.minute - 1 })} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: '0.25rem', display: 'flex', alignItems: 'center' }} aria-label="Decrease minute">
                <Minus size={14} />
              </button>
              <span style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--color-accent)', minWidth: 36, textAlign: 'center', fontVariantNumeric: 'tabular-nums' }}>
                {state.minute}'
              </span>
              <button onClick={() => dispatch({ type: 'SET_MINUTE', payload: state.minute + 1 })} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: '0.25rem', display: 'flex', alignItems: 'center' }} aria-label="Increase minute">
                <Plus size={14} />
              </button>
            </div>
          </div>

          {state.selectedType === 'Goal' && (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {[
                { label: 'Own Goal', value: state.isOwnGoal, action: 'TOGGLE_OWN_GOAL' as const },
                { label: 'Penalty', value: state.isPenalty, action: 'TOGGLE_PENALTY' as const },
              ].map(({ label, value, action }) => (
                <button key={label} onClick={() => dispatch({ type: action })} style={{
                  padding: '0.5rem 0.875rem',
                  background: value ? 'var(--color-accent-subtle)' : 'var(--color-bg-surface)',
                  border: `1px solid ${value ? 'var(--color-accent)' : 'var(--color-border)'}`,
                  borderRadius: 'var(--radius-md)', cursor: 'pointer',
                  fontSize: '0.75rem', fontWeight: 600,
                  color: value ? 'var(--color-accent-text)' : 'var(--color-text-secondary)',
                  transition: 'all var(--transition-fast)',
                  fontFamily: 'var(--font-body)',
                }}>
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Confirm button */}
        <button
          onClick={handleLog}
          disabled={!canLog}
          style={{
            width: '100%', padding: '1rem',
            background: canLog ? 'var(--color-accent)' : 'var(--color-bg-elevated)',
            color: canLog ? '#000' : 'var(--color-text-muted)',
            border: 'none', borderRadius: 'var(--radius-md)',
            fontWeight: 700, fontSize: '0.9rem', cursor: canLog ? 'pointer' : 'not-allowed',
            transition: 'all var(--transition-fast)',
            fontFamily: 'var(--font-body)',
          }}
        >
          {previewText}
        </button>

        {/* Logged events */}
        {state.events.length > 0 && (
          <div>
            <p style={{ margin: '0 0 0.625rem', fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Logged Events ({state.events.length})</p>
            <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
              {[...state.events].reverse().map((ev, idx) => (
                <div key={ev.id} style={{
                  display: 'flex', alignItems: 'center', gap: '0.625rem',
                  padding: '0.625rem 1rem',
                  borderBottom: idx < state.events.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
                }}>
                  <span style={{ fontSize: '1rem' }}>{ev.type === 'Goal' ? '⚽' : ev.type === 'YellowCard' ? '🟨' : ev.type === 'RedCard' ? '🟥' : '🔄'}</span>
                  <span style={{ fontWeight: 700, fontSize: '0.75rem', color: 'var(--color-accent-text)', background: 'var(--color-accent-subtle)', borderRadius: 4, padding: '1px 6px', flexShrink: 0 }}>{ev.minute}'</span>
                  <span style={{ flex: 1, fontSize: '0.875rem', color: 'var(--color-text-primary)', fontWeight: 500 }}>
                    {ev.playerName}
                    {ev.isOwnGoal && <span style={{ color: 'var(--color-danger)', fontSize: '0.75rem' }}> (OG)</span>}
                    {ev.isPenalty && <span style={{ color: 'var(--color-info)', fontSize: '0.75rem' }}> (P)</span>}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{ev.teamName}</span>
                  <button onClick={() => dispatch({ type: 'DELETE_EVENT', payload: ev.id })} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-danger)', padding: 4, display: 'flex', alignItems: 'center' }} aria-label="Delete event">
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
