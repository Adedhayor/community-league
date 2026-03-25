import { Link } from 'react-router-dom'
import { Users, Calendar, UserPlus, BarChart2, PlusCircle, Clock } from 'lucide-react'
import { getLeague, getTeams, getMatches, getTeamPlayers } from '../../data/mock'
import { formatDate } from '../../lib/utils'

export default function OwnerDashboard() {
  const league = getLeague()
  const teams = getTeams()
  const matches = getMatches()
  const completedMatches = matches.filter(m => m.status === 'Completed')
  const allPlayers = teams.flatMap(t => getTeamPlayers(t.id))
  const stats = [
    { label: 'Teams', value: teams.length, icon: <Users size={18} />, color: '#2B6CB0', bg: 'rgba(43,108,176,0.15)' },
    { label: 'Matches Played', value: completedMatches.length, icon: <BarChart2 size={18} />, color: '#22C55E', bg: 'rgba(34,197,94,0.15)' },
    { label: 'Pending Invites', value: 2, icon: <UserPlus size={18} />, color: 'var(--color-accent)', bg: 'var(--color-accent-subtle)' },
    { label: 'Total Players', value: allPlayers.length, icon: <Users size={18} />, color: '#6B7280', bg: 'rgba(107,114,128,0.15)' },
  ]

  const quickActions = [
    { label: 'Schedule Match', icon: <Calendar size={22} />, to: '/dashboard/leagues/optimus-league/matches/new', color: '#2B6CB0', bg: 'rgba(43,108,176,0.12)', border: 'rgba(43,108,176,0.3)' },
    { label: 'Add Team', icon: <PlusCircle size={22} />, to: '/dashboard/leagues/optimus-league/teams/team-phoenix', color: '#22C55E', bg: 'rgba(34,197,94,0.12)', border: 'rgba(34,197,94,0.3)' },
    { label: 'Invite Lead', icon: <UserPlus size={22} />, to: '/dashboard/leagues/optimus-league/members', color: 'var(--color-accent)', bg: 'var(--color-accent-subtle)', border: 'rgba(245,158,11,0.3)' },
  ]

  const activityFeed = [
    { text: 'Phoenix FC beat Lagos Warriors 3–1', time: '2025-03-02', type: 'result' },
    { text: 'Phoenix FC beat Surulere Spartans 4–1', time: '2025-03-02', type: 'result' },
    { text: 'Tunde Adeyemi accepted team lead invite for Lagos Warriors', time: '2025-02-10', type: 'invite' },
    { text: 'Ikorodu United beat Yaba Rangers 3–1', time: '2025-02-16', type: 'result' },
    { text: 'Chidi Nwosu accepted team lead invite for Ikeja Eagles', time: '2025-02-05', type: 'invite' },
  ]

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-text-dark)', letterSpacing: '-0.03em' }}>My Leagues</h1>
          <p style={{ margin: '0.25rem 0 0', color: 'var(--color-text-dark-secondary)', fontSize: '0.875rem' }}>Managing <strong>{league.name}</strong> · {league.location}</p>
        </div>
        <Link to="/dashboard/create-league" style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.375rem',
          background: 'var(--color-accent)', color: '#000',
          padding: '0.5rem 1.125rem',
          borderRadius: 'var(--radius-md)',
          textDecoration: 'none', fontWeight: 600, fontSize: '0.875rem',
        }}>
          <PlusCircle size={15} />New League
        </Link>
      </div>

      {/* Stats strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.875rem', marginBottom: '2rem' }}>
        {stats.map(s => (
          <div key={s.label} style={{ background: '#fff', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', padding: '1rem 1.25rem', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-text-dark-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</span>
              <span style={{ width: 32, height: 32, borderRadius: 8, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>{s.icon}</span>
            </div>
            <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-text-dark)', letterSpacing: '-0.04em', lineHeight: 1 }}>{s.value}</span>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <h2 style={{ margin: '0 0 1rem', fontSize: '1rem', fontWeight: 700, color: 'var(--color-text-dark)', letterSpacing: '-0.01em' }}>Quick Actions</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.875rem', marginBottom: '2.5rem' }}>
        {quickActions.map(a => (
          <Link key={a.label} to={a.to} style={{ textDecoration: 'none' }}>
            <div style={{
              background: a.bg, border: `1px solid ${a.border}`,
              borderRadius: 'var(--radius-lg)', padding: '1.25rem',
              display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.625rem',
              transition: 'transform var(--transition-fast), box-shadow var(--transition-fast)',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              <span style={{ color: a.color }}>{a.icon}</span>
              <span style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--color-text-dark)' }}>{a.label}</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Activity feed */}
      <h2 style={{ margin: '0 0 1rem', fontSize: '1rem', fontWeight: 700, color: 'var(--color-text-dark)', letterSpacing: '-0.01em' }}>Recent Activity</h2>
      <div style={{ background: '#fff', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
        {activityFeed.map((item, idx) => (
          <div key={idx} style={{
            display: 'flex', alignItems: 'center', gap: '0.875rem',
            padding: '0.875rem 1.25rem',
            borderBottom: idx < activityFeed.length - 1 ? '1px solid var(--color-border-light)' : 'none',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: item.type === 'result' ? 'rgba(34,197,94,0.12)' : 'var(--color-accent-subtle)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              {item.type === 'result' ? <BarChart2 size={16} color="#22C55E" /> : <UserPlus size={16} color="var(--color-accent)" />}
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-dark)', fontWeight: 500 }}>{item.text}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-text-muted)', fontSize: '0.75rem', whiteSpace: 'nowrap' }}>
              <Clock size={11} />
              {formatDate(item.time, { day: 'numeric', month: 'short' })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
