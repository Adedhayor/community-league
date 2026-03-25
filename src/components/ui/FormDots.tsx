interface FormDotsProps {
  form: ('W' | 'D' | 'L')[]
  size?: 'sm' | 'md'
}

const colorMap = {
  W: { bg: 'var(--color-form-win)', color: '#fff' },
  D: { bg: 'var(--color-form-draw)', color: '#fff' },
  L: { bg: 'var(--color-form-loss)', color: '#fff' },
}

export function FormDots({ form, size = 'sm' }: FormDotsProps) {
  const dim = size === 'sm' ? 20 : 24

  return (
    <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
      {form.map((result, i) => (
        <span
          key={i}
          title={result === 'W' ? 'Win' : result === 'D' ? 'Draw' : 'Loss'}
          style={{
            width: dim,
            height: dim,
            borderRadius: 4,
            background: colorMap[result].bg,
            color: colorMap[result].color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: size === 'sm' ? '0.6rem' : '0.7rem',
            fontWeight: 700,
            letterSpacing: 0,
            flexShrink: 0,
          }}
        >
          {result}
        </span>
      ))}
    </div>
  )
}
