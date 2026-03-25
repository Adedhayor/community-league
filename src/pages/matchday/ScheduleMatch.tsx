import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Calendar, MapPin, User } from 'lucide-react'
import { getTeams } from '../../data/mock'
import { TeamBadge } from '../../components/ui'

export default function ScheduleMatch() {
  useParams<{ leagueId: string }>()
  const navigate = useNavigate()
  const teams = getTeams()

  const [homeTeamId, setHomeTeamId] = useState('')
  const [awayTeamId, setAwayTeamId] = useState('')
  const [scheduledAt, setScheduledAt] = useState('')
  const [venue, setVenue] = useState('')
  const [referee, setReferee] = useState('')

  const homeTeam = teams.find(t => t.id === homeTeamId)
  const awayTeam = teams.find(t => t.id === awayTeamId)

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '0.625rem 0.875rem',
    background: '#fff', border: '1px solid var(--color-border-light)',
    borderRadius: 'var(--radius-md)', color: 'var(--color-text-dark)',
    fontSize: '0.875rem', outline: 'none', boxSizing: 'border-box',
    fontFamily: 'var(--font-body)',
  }
  const labelStyle: React.CSSProperties = { display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-dark-secondary)', marginBottom: '0.375rem' }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/dashboard')
  }

  return (
    <div style={{ maxWidth: 560 }}>
      <h1 style={{ margin: '0 0 0.25rem', fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-text-dark)', letterSpacing: '-0.03em' }}>Schedule a Match</h1>
      <p style={{ margin: '0 0 2rem', color: 'var(--color-text-dark-secondary)', fontSize: '0.875rem' }}>Set up a fixture between two teams in OPTIMUS League.</p>

      <form onSubmit={handleSubmit}>
        <div style={{ background: '#fff', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-xl)', padding: '1.75rem', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

          {/* Team selectors + VS */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>Home Team</label>
              <select value={homeTeamId} onChange={e => setHomeTeamId(e.target.value)} required style={{ ...inputStyle, cursor: 'pointer' }}>
                <option value="">Select team</option>
                {teams.filter(t => t.id !== awayTeamId).map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
              {homeTeam && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <TeamBadge name={homeTeam.name} primaryColor={homeTeam.primaryColor} size="sm" />
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-text-dark-secondary)' }}>{homeTeam.homeGround}</span>
                </div>
              )}
            </div>
            <div style={{ fontWeight: 800, fontSize: '1.125rem', color: 'var(--color-text-muted)', flexShrink: 0, paddingTop: '1.5rem' }}>VS</div>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>Away Team</label>
              <select value={awayTeamId} onChange={e => setAwayTeamId(e.target.value)} required style={{ ...inputStyle, cursor: 'pointer' }}>
                <option value="">Select team</option>
                {teams.filter(t => t.id !== homeTeamId).map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
              {awayTeam && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <TeamBadge name={awayTeam.name} primaryColor={awayTeam.primaryColor} size="sm" />
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-text-dark-secondary)' }}>{awayTeam.homeGround}</span>
                </div>
              )}
            </div>
          </div>

          {/* Date / time */}
          <div>
            <label style={labelStyle}><Calendar size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />Date &amp; Time <span style={{ color: 'var(--color-danger)' }}>*</span></label>
            <input type="datetime-local" value={scheduledAt} onChange={e => setScheduledAt(e.target.value)} required style={inputStyle} />
          </div>

          {/* Venue */}
          <div>
            <label style={labelStyle}><MapPin size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />Venue</label>
            <input value={venue} onChange={e => setVenue(e.target.value)} placeholder={homeTeam?.homeGround ?? 'Enter venue name'} style={inputStyle} />
          </div>

          {/* Referee */}
          <div>
            <label style={labelStyle}><User size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />Referee <span style={{ fontWeight: 400, color: 'var(--color-text-muted)' }}>(optional)</span></label>
            <input value={referee} onChange={e => setReferee(e.target.value)} placeholder="e.g. Mr. Kehinde Bello" style={inputStyle} />
          </div>
        </div>

        <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" style={{
            padding: '0.625rem 1.5rem',
            background: 'var(--color-accent)', color: '#000',
            border: 'none', borderRadius: 'var(--radius-md)',
            fontWeight: 700, fontSize: '0.875rem', cursor: 'pointer',
            fontFamily: 'var(--font-body)',
          }}>
            Schedule Match →
          </button>
        </div>
      </form>
    </div>
  )
}
