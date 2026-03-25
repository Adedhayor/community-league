import type { ReactNode } from 'react'

interface BadgeProps {
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral'
  size?: 'sm' | 'md'
  children: ReactNode
}

const variantStyles = {
  success: { background: 'var(--color-success-subtle)', color: 'var(--color-success)' },
  warning: { background: 'var(--color-accent-subtle)', color: 'var(--color-accent)' },
  danger: { background: 'var(--color-danger-subtle)', color: 'var(--color-danger)' },
  info: { background: 'rgba(59,130,246,0.15)', color: 'var(--color-info)' },
  neutral: { background: 'rgba(107,114,128,0.15)', color: 'var(--color-text-secondary)' },
}

const sizeStyles = {
  sm: { fontSize: '0.7rem', padding: '2px 7px' },
  md: { fontSize: '0.75rem', padding: '3px 10px' },
}

export function Badge({ variant = 'neutral', size = 'md', children }: BadgeProps) {
  return (
    <span style={{
      ...variantStyles[variant],
      ...sizeStyles[size],
      fontWeight: 600,
      borderRadius: 'var(--radius-full)',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      display: 'inline-block',
      whiteSpace: 'nowrap',
    }}>
      {children}
    </span>
  )
}
