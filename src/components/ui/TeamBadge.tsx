interface TeamBadgeProps {
  name: string
  primaryColor: string
  logoUrl?: string
  size?: 'sm' | 'md' | 'lg'
}

const sizeMap = {
  sm: { dim: 28, fontSize: '0.65rem' },
  md: { dim: 40, fontSize: '0.75rem' },
  lg: { dim: 64, fontSize: '0.9rem' },
}

export function TeamBadge({ name, primaryColor, logoUrl, size = 'md' }: TeamBadgeProps) {
  const { dim } = sizeMap[size]
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

  return (
    <div
      style={{
        width: dim,
        height: dim,
        borderRadius: '50%',
        background: primaryColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        overflow: 'hidden',
      }}
      aria-label={name}
    >
      {logoUrl ? (
        <img src={logoUrl} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        <span style={{ color: '#fff', fontWeight: 800, fontSize: sizeMap[size].fontSize, letterSpacing: '-0.02em' }}>
          {initials}
        </span>
      )}
    </div>
  )
}
