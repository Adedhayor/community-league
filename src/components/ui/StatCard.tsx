import type { ReactNode } from 'react'

interface StatCardProps {
  label: string
  value: string | number
  icon?: ReactNode
  accent?: boolean
  dark?: boolean
}

export function StatCard({ label, value, icon, accent = false, dark = false }: StatCardProps) {
  return (
    <div style={{
      background: dark ? 'var(--color-bg-elevated)' : '#fff',
      border: `1px solid ${dark ? 'var(--color-border)' : 'var(--color-border-light)'}`,
      borderRadius: 'var(--radius-lg)',
      padding: '1rem 1.25rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.25rem',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: dark ? 'var(--color-text-muted)' : 'var(--color-text-dark-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {label}
        </span>
        {icon && <span style={{ color: accent ? 'var(--color-accent)' : 'var(--color-text-muted)' }}>{icon}</span>}
      </div>
      <span style={{
        fontSize: '1.75rem',
        fontWeight: 800,
        color: accent ? 'var(--color-accent)' : dark ? 'var(--color-text-primary)' : 'var(--color-text-dark)',
        letterSpacing: '-0.03em',
        lineHeight: 1.1,
      }}>
        {value}
      </span>
    </div>
  )
}
