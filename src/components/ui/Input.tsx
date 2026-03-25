import type { InputHTMLAttributes, ReactNode } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  leftIcon?: ReactNode
  dark?: boolean
}

export function Input({ label, error, leftIcon, dark = false, style, id, ...props }: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
      {label && (
        <label htmlFor={inputId} style={{
          fontSize: '0.8rem',
          fontWeight: 600,
          color: dark ? 'var(--color-text-secondary)' : 'var(--color-text-dark-secondary)',
          letterSpacing: '0.02em',
        }}>
          {label}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        {leftIcon && (
          <span style={{
            position: 'absolute',
            left: '0.75rem',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--color-text-muted)',
            display: 'flex',
            alignItems: 'center',
          }}>
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          style={{
            width: '100%',
            padding: leftIcon ? '0.625rem 0.875rem 0.625rem 2.5rem' : '0.625rem 0.875rem',
            background: dark ? 'var(--color-bg-elevated)' : '#fff',
            border: `1px solid ${error ? 'var(--color-danger)' : dark ? 'var(--color-border)' : 'var(--color-border-light)'}`,
            borderRadius: 'var(--radius-md)',
            color: dark ? 'var(--color-text-primary)' : 'var(--color-text-dark)',
            fontSize: '0.875rem',
            outline: 'none',
            boxSizing: 'border-box',
            transition: 'border-color var(--transition-fast)',
            fontFamily: 'var(--font-body)',
            ...style,
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--color-accent)'; props.onFocus?.(e) }}
          onBlur={(e) => { e.currentTarget.style.borderColor = error ? 'var(--color-danger)' : dark ? 'var(--color-border)' : 'var(--color-border-light)'; props.onBlur?.(e) }}
          {...props}
        />
      </div>
      {error && <span style={{ fontSize: '0.75rem', color: 'var(--color-danger)' }}>{error}</span>}
    </div>
  )
}
