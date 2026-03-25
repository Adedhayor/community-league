import type { ReactNode } from 'react'
import { Inbox } from 'lucide-react'

interface EmptyStateProps {
  title: string
  description?: string
  action?: ReactNode
  icon?: ReactNode
  dark?: boolean
}

export function EmptyState({ title, description, action, icon, dark = false }: EmptyStateProps) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '3rem 1.5rem',
      textAlign: 'center',
      gap: '0.75rem',
    }}>
      <div style={{
        width: 56,
        height: 56,
        borderRadius: '50%',
        background: dark ? 'var(--color-bg-elevated)' : 'var(--color-bg-light)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--color-text-muted)',
      }}>
        {icon ?? <Inbox size={24} />}
      </div>
      <div>
        <p style={{ margin: 0, fontWeight: 600, color: dark ? 'var(--color-text-primary)' : 'var(--color-text-dark)', fontSize: '0.95rem' }}>{title}</p>
        {description && <p style={{ margin: '0.25rem 0 0', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>{description}</p>}
      </div>
      {action}
    </div>
  )
}
