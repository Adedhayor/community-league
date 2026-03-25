import { Link, useParams } from 'react-router-dom'
import { UserPlus, MoreVertical } from 'lucide-react'
import { getTeam, getTeamPlayers } from '../../data/mock'
import { Badge, EmptyState } from '../../components/ui'

export default function SquadManagement() {
  const { leagueId, teamId } = useParams<{ leagueId: string; teamId: string }>()
  const team = getTeam(teamId ?? '')
  const players = getTeamPlayers(teamId ?? '')
  const pendingCount = players.filter(p => p.invitationStatus === 'Pending').length

  if (!team) return <div>Team not found</div>

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.25rem' }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: team.primaryColor, flexShrink: 0 }} />
            <h1 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-text-dark)', letterSpacing: '-0.03em' }}>{team.name}</h1>
          </div>
          <p style={{ margin: 0, color: 'var(--color-text-dark-secondary)', fontSize: '0.875rem' }}>
            {players.length} players · {pendingCount > 0 ? <span style={{ color: 'var(--color-accent)', fontWeight: 600 }}>{pendingCount} pending invite{pendingCount > 1 ? 's' : ''}</span> : 'all confirmed'}
          </p>
        </div>
        <Link to={`/dashboard/leagues/${leagueId}/teams/${teamId}/add-player`} style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.375rem',
          background: 'var(--color-accent)', color: '#000',
          padding: '0.5rem 1.125rem',
          borderRadius: 'var(--radius-md)',
          textDecoration: 'none', fontWeight: 600, fontSize: '0.875rem',
        }}>
          <UserPlus size={15} />Add Player
        </Link>
      </div>

      {players.length === 0 ? (
        <EmptyState
          title="No players yet"
          description="Add your first player to get the squad started."
          action={
            <Link to={`/dashboard/leagues/${leagueId}/teams/${teamId}/add-player`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', background: 'var(--color-accent)', color: '#000', padding: '0.5rem 1.125rem', borderRadius: 'var(--radius-md)', textDecoration: 'none', fontWeight: 600, fontSize: '0.875rem' }}>
              <UserPlus size={14} />Add First Player
            </Link>
          }
        />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '0.75rem' }}>
          {players.map(p => (
            <div key={p.id} style={{
              background: '#fff', border: '1px solid var(--color-border-light)',
              borderRadius: 'var(--radius-lg)', padding: '1rem 1.25rem',
              display: 'flex', alignItems: 'center', gap: '0.875rem',
              boxShadow: 'var(--shadow-sm)',
              transition: 'box-shadow var(--transition-fast)',
            }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = 'var(--shadow-md)')}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = 'var(--shadow-sm)')}
            >
              {/* Jersey number */}
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                background: team.primaryColor,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 800, fontSize: '0.875rem', color: '#fff', flexShrink: 0,
              }}>
                {p.jerseyNumber ?? '?'}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--color-text-dark)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {p.firstName} {p.lastName}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.775rem', color: 'var(--color-text-muted)' }}>{p.position ?? 'Unknown'}</span>
                  <Badge variant={p.status === 'Active' ? 'success' : p.status === 'Suspended' ? 'danger' : 'neutral'} size="sm">
                    {p.invitationStatus === 'Pending' ? 'Pending' : p.status}
                  </Badge>
                </div>
              </div>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: 4, flexShrink: 0, display: 'flex', alignItems: 'center' }} aria-label="Player options">
                <MoreVertical size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
