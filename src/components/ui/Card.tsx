import type { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  dark?: boolean
  hoverable?: boolean
  padding?: 'sm' | 'md' | 'lg'
  children: ReactNode
}

const paddingMap = { sm: '0.75rem', md: '1.25rem', lg: '1.75rem' }

export function Card({ dark = false, hoverable = false, padding = 'md', children, style, ...props }: CardProps) {
  return (
    <div
      style={{
        background: dark ? 'var(--color-bg-surface)' : 'var(--color-bg-card)',
        border: `1px solid ${dark ? 'var(--color-border)' : 'var(--color-border-light)'}`,
        borderRadius: 'var(--radius-lg)',
        padding: paddingMap[padding],
        transition: hoverable ? 'transform var(--transition-fast), box-shadow var(--transition-fast)' : undefined,
        cursor: hoverable ? 'pointer' : undefined,
        boxShadow: dark ? 'none' : 'var(--shadow-sm)',
        ...style,
      }}
      onMouseEnter={hoverable ? (e) => {
        const el = e.currentTarget
        el.style.transform = 'translateY(-2px)'
        el.style.boxShadow = 'var(--shadow-md)'
      } : undefined}
      onMouseLeave={hoverable ? (e) => {
        const el = e.currentTarget
        el.style.transform = 'translateY(0)'
        el.style.boxShadow = dark ? 'none' : 'var(--shadow-sm)'
      } : undefined}
      {...props}
    >
      {children}
    </div>
  )
}
