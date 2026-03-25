import { Link, useParams } from 'react-router-dom'
import { Trophy, CheckCircle, XCircle } from 'lucide-react'
import { getLeague, mockTeams } from '../../data/mock'
import { TeamBadge } from '../../components/ui'

export default function AcceptInvite() {
  useParams<{ token: string }>()
  const league = getLeague()
  // Simulate invite details from token
  const team = mockTeams[0]

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem' }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        {/* Branding */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Trophy size={22} color="#000" />
            </div>
            <span style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--color-text-primary)', letterSpacing: '-0.02em' }}>
              Community<span style={{ color: 'var(--color-accent)' }}>League</span>
            </span>
          </Link>
        </div>

        {/* Invite card */}
        <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: '2rem', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
          <h2 style={{ margin: '0 0 0.375rem', fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-primary)', textAlign: 'center', letterSpacing: '-0.02em' }}>
            You've been invited!
          </h2>
          <p style={{ margin: '0 0 1.75rem', color: 'var(--color-text-muted)', fontSize: '0.875rem', textAlign: 'center' }}>
            Emeka Okafor invited you to join a league as a Team Lead.
          </p>

          {/* League + Team details */}
          <div style={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border-subtle)' }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: 'linear-gradient(135deg, var(--color-accent), #d97706)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Trophy size={18} color="#000" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-text-primary)' }}>{league.name}</div>
                <div style={{ fontSize: '0.775rem', color: 'var(--color-text-muted)' }}>{league.location}</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <TeamBadge name={team.name} primaryColor={team.primaryColor} size="md" />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-text-primary)' }}>{team.name}</div>
                <div style={{ fontSize: '0.775rem', color: 'var(--color-text-muted)' }}>Your role: <span style={{ color: 'var(--color-accent-text)', fontWeight: 600 }}>Team Lead</span></div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button style={{
              flex: 1, padding: '0.75rem',
              background: 'var(--color-accent)', color: '#000', border: 'none',
              borderRadius: 'var(--radius-md)', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.375rem',
              fontFamily: 'var(--font-body)',
              transition: 'background var(--transition-fast)',
            }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-accent-hover)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--color-accent)')}
            >
              <CheckCircle size={16} />Accept
            </button>
            <button style={{
              flex: 1, padding: '0.75rem',
              background: 'transparent', color: 'var(--color-text-secondary)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.375rem',
              fontFamily: 'var(--font-body)',
            }}>
              <XCircle size={16} />Decline
            </button>
          </div>
        </div>

        <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.825rem', color: 'var(--color-text-muted)' }}>
          Don't have an account?{' '}
          <Link to="/login" style={{ color: 'var(--color-accent)', fontWeight: 600, textDecoration: 'none' }}>Register first</Link>
        </p>
      </div>
    </div>
  )
}
