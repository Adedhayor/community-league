import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, UserPlus } from 'lucide-react'
import { getTeam, getTeamPlayers } from '../../data/mock'

export default function AddPlayer() {
  const { leagueId, teamId } = useParams<{ leagueId: string; teamId: string }>()
  const navigate = useNavigate()
  const team = getTeam(teamId ?? '')
  const existingPlayers = getTeamPlayers(teamId ?? '')

  const nextJersey = Math.max(0, ...existingPlayers.map(p => p.jerseyNumber ?? 0)) + 1

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [jersey, setJersey] = useState(String(nextJersey))
  const [position, setPosition] = useState('')

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '0.625rem 0.875rem',
    background: '#fff', border: '1px solid var(--color-border-light)',
    borderRadius: 'var(--radius-md)', color: 'var(--color-text-dark)',
    fontSize: '0.875rem', outline: 'none', boxSizing: 'border-box',
    fontFamily: 'var(--font-body)',
  }

  const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: '0.8rem', fontWeight: 600,
    color: 'var(--color-text-dark-secondary)', marginBottom: '0.375rem',
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate(`/dashboard/leagues/${leagueId}/teams/${teamId}`)
  }

  return (
    <div style={{ maxWidth: 500 }}>
      <Link to={`/dashboard/leagues/${leagueId}/teams/${teamId}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', color: 'var(--color-text-dark-secondary)', fontSize: '0.825rem', fontWeight: 500, textDecoration: 'none', marginBottom: '1.5rem' }}>
        <ChevronLeft size={15} />Back to {team?.name ?? 'squad'}
      </Link>

      <h1 style={{ margin: '0 0 0.25rem', fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-text-dark)', letterSpacing: '-0.03em' }}>Add Player</h1>
      <p style={{ margin: '0 0 2rem', color: 'var(--color-text-dark-secondary)', fontSize: '0.875rem' }}>Player will receive an email invite to join the squad.</p>

      <form onSubmit={handleSubmit}>
        <div style={{ background: '#fff', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-xl)', padding: '1.75rem', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', gap: '1.125rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={labelStyle}>First Name <span style={{ color: 'var(--color-danger)' }}>*</span></label>
              <input value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="e.g. Babatunde" required style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Last Name <span style={{ color: 'var(--color-danger)' }}>*</span></label>
              <input value={lastName} onChange={e => setLastName(e.target.value)} placeholder="e.g. Alabi" required style={inputStyle} />
            </div>
          </div>
          <div>
            <label style={labelStyle}>Email Address <span style={{ color: 'var(--color-danger)' }}>*</span></label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="player@example.com" required style={inputStyle} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={labelStyle}>Jersey Number <span style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', fontWeight: 400 }}>(next: {nextJersey})</span></label>
              <input type="number" min="1" max="99" value={jersey} onChange={e => setJersey(e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Position</label>
              <select value={position} onChange={e => setPosition(e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }}>
                <option value="">Select position</option>
                <option>Goalkeeper</option>
                <option>Defender</option>
                <option>Midfielder</option>
                <option>Forward</option>
              </select>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" style={{
            display: 'flex', alignItems: 'center', gap: '0.375rem',
            padding: '0.625rem 1.5rem',
            background: 'var(--color-accent)', color: '#000',
            border: 'none', borderRadius: 'var(--radius-md)',
            fontWeight: 700, fontSize: '0.875rem', cursor: 'pointer',
            fontFamily: 'var(--font-body)',
          }}>
            <UserPlus size={15} />Add Player &amp; Send Invite
          </button>
        </div>
      </form>
    </div>
  )
}
