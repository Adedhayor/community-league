import { useState } from 'react'
import { UserX, RefreshCw } from 'lucide-react'
import { mockUsers, getTeams } from '../../data/mock'
import { Badge } from '../../components/ui'
import { formatDate } from '../../lib/utils'

const roleOptions = ['All', 'Owner', 'TeamLead', 'Player']

const mockMembers = [
  { userId: 'user-001', role: 'Owner', teamId: null, status: 'Accepted', joinedAt: '2025-01-15' },
  { userId: 'user-002', role: 'TeamLead', teamId: 'team-warriors', status: 'Accepted', joinedAt: '2025-01-22' },
  { userId: 'user-003', role: 'TeamLead', teamId: 'team-eagles', status: 'Accepted', joinedAt: '2025-01-22' },
  { userId: 'user-004', role: 'TeamLead', teamId: 'team-lions', status: 'Accepted', joinedAt: '2025-01-22' },
  { userId: 'user-005', role: 'TeamLead', teamId: 'team-spartans', status: 'Accepted', joinedAt: '2025-01-22' },
  { userId: 'user-006', role: 'TeamLead', teamId: 'team-rangers', status: 'Accepted', joinedAt: '2025-01-22' },
  { userId: 'user-007', role: 'TeamLead', teamId: 'team-united', status: 'Accepted', joinedAt: '2025-01-22' },
  { userId: 'user-008', role: 'TeamLead', teamId: 'team-falcons', status: 'Pending', joinedAt: null },
]

export default function MembersManagement() {
  const [roleFilter, setRoleFilter] = useState('All')
  const teams = getTeams()

  const filtered = mockMembers.filter(m => roleFilter === 'All' || m.role === roleFilter)

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-text-dark)', letterSpacing: '-0.03em' }}>Members &amp; Roles</h1>
          <p style={{ margin: '0.25rem 0 0', color: 'var(--color-text-dark-secondary)', fontSize: '0.875rem' }}>{filtered.length} members in OPTIMUS League</p>
        </div>
      </div>

      {/* Role filter */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', overflowX: 'auto' }}>
        {roleOptions.map(r => (
          <button key={r} onClick={() => setRoleFilter(r)} style={{
            padding: '0.375rem 1rem', borderRadius: 'var(--radius-full)',
            border: `1px solid ${roleFilter === r ? 'var(--color-accent)' : 'var(--color-border-light)'}`,
            background: roleFilter === r ? 'var(--color-accent-subtle)' : 'transparent',
            color: roleFilter === r ? 'var(--color-accent)' : 'var(--color-text-dark-secondary)',
            fontWeight: roleFilter === r ? 600 : 500, fontSize: '0.8rem', cursor: 'pointer',
            fontFamily: 'var(--font-body)', whiteSpace: 'nowrap',
          }}>
            {r}
          </button>
        ))}
      </div>

      <div style={{ background: '#fff', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 500 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-border-light)' }}>
                {['Member', 'Role', 'Team', 'Status', 'Joined', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((m, idx) => {
                const user = mockUsers.find(u => u.id === m.userId)
                const team = m.teamId ? teams.find(t => t.id === m.teamId) : null
                return (
                  <tr key={m.userId} style={{ borderBottom: idx < filtered.length - 1 ? '1px solid var(--color-border-light)' : 'none', transition: 'background var(--transition-fast)' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-bg-light-hover)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                        <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700, color: '#000', flexShrink: 0 }}>
                          {user?.firstName[0]}{user?.lastName[0]}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--color-text-dark)' }}>{user?.firstName} {user?.lastName}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{user?.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <Badge variant={m.role === 'Owner' ? 'warning' : m.role === 'TeamLead' ? 'info' : 'neutral'} size="sm">{m.role}</Badge>
                    </td>
                    <td style={{ padding: '0.75rem 1rem', fontSize: '0.875rem', color: 'var(--color-text-dark-secondary)' }}>{team?.name ?? '–'}</td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <Badge variant={m.status === 'Accepted' ? 'success' : 'warning'} size="sm">{m.status}</Badge>
                    </td>
                    <td style={{ padding: '0.75rem 1rem', fontSize: '0.825rem', color: 'var(--color-text-muted)' }}>
                      {m.joinedAt ? formatDate(m.joinedAt, { day: 'numeric', month: 'short' }) : '—'}
                    </td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      {m.role !== 'Owner' && (
                        <div style={{ display: 'flex', gap: '0.375rem' }}>
                          <button style={{ padding: '0.375rem', background: 'transparent', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-sm)', cursor: 'pointer', color: 'var(--color-info)', display: 'flex', alignItems: 'center' }} aria-label="Reassign">
                            <RefreshCw size={13} />
                          </button>
                          <button style={{ padding: '0.375rem', background: 'transparent', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-sm)', cursor: 'pointer', color: 'var(--color-danger)', display: 'flex', alignItems: 'center' }} aria-label="Remove">
                            <UserX size={13} />
                          </button>
                        </div>
                      )}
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
