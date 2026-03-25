import { useState } from 'react'
import { Save } from 'lucide-react'
import { getLeague } from '../../data/mock'

export default function LeagueSettings() {
  const league = getLeague()
  const [name, setName] = useState(league.name)
  const [description, setDescription] = useState(league.description ?? '')
  const [location, setLocation] = useState(league.location ?? '')
  const [pointsWin, setPointsWin] = useState(String(league.pointsForWin))
  const [pointsDraw, setPointsDraw] = useState(String(league.pointsForDraw))
  const [pointsLoss, setPointsLoss] = useState(String(league.pointsForLoss))
  const [rules, setRules] = useState(league.rules ?? '')
  const [saved, setSaved] = useState(false)

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '0.625rem 0.875rem',
    background: '#fff', border: '1px solid var(--color-border-light)',
    borderRadius: 'var(--radius-md)', color: 'var(--color-text-dark)',
    fontSize: '0.875rem', outline: 'none', boxSizing: 'border-box',
    fontFamily: 'var(--font-body)',
  }

  const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: '0.8rem', fontWeight: 600,
    color: 'var(--color-text-dark-secondary)', marginBottom: '0.375rem',
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div style={{ maxWidth: 600 }}>
      <h1 style={{ margin: '0 0 0.25rem', fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-text-dark)', letterSpacing: '-0.03em' }}>League Settings</h1>
      <p style={{ margin: '0 0 2rem', color: 'var(--color-text-dark-secondary)', fontSize: '0.875rem' }}>Update your league's details and rules.</p>

      <form onSubmit={handleSave}>
        <div style={{ background: '#fff', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-xl)', padding: '1.75rem', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', gap: '1.125rem' }}>
          <div>
            <label style={labelStyle}>League Name</label>
            <input value={name} onChange={e => setName(e.target.value)} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Description</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
          </div>
          <div>
            <label style={labelStyle}>Location</label>
            <input value={location} onChange={e => setLocation(e.target.value)} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Points System</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.625rem' }}>
              {[
                { label: 'Win', value: pointsWin, set: setPointsWin },
                { label: 'Draw', value: pointsDraw, set: setPointsDraw },
                { label: 'Loss', value: pointsLoss, set: setPointsLoss },
              ].map(({ label, value, set }) => (
                <div key={label}>
                  <label style={{ ...labelStyle, fontSize: '0.72rem' }}>{label}</label>
                  <input type="number" min="0" max="10" value={value} onChange={e => set(e.target.value)} style={{ ...inputStyle, textAlign: 'center' }} />
                </div>
              ))}
            </div>
          </div>
          <div>
            <label style={labelStyle}>Rules</label>
            <textarea value={rules} onChange={e => setRules(e.target.value)} rows={4} style={{ ...inputStyle, resize: 'vertical' }} />
          </div>

          {/* Status */}
          <div style={{ paddingTop: '0.5rem', borderTop: '1px solid var(--color-border-light)' }}>
            <label style={labelStyle}>League Status</label>
            <div style={{ display: 'flex', gap: '0.625rem', flexWrap: 'wrap' }}>
              {['Draft', 'Active', 'Completed', 'Cancelled'].map(s => (
                <button key={s} type="button" style={{
                  padding: '0.375rem 0.875rem',
                  background: s === league.status ? 'var(--color-accent-subtle)' : 'transparent',
                  border: `1px solid ${s === league.status ? 'var(--color-accent)' : 'var(--color-border-light)'}`,
                  borderRadius: 'var(--radius-full)', cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem',
                  color: s === league.status ? 'var(--color-accent)' : 'var(--color-text-dark-secondary)',
                  fontFamily: 'var(--font-body)',
                }}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" style={{
            display: 'flex', alignItems: 'center', gap: '0.375rem',
            padding: '0.625rem 1.5rem',
            background: saved ? 'var(--color-success)' : 'var(--color-accent)',
            color: saved ? '#fff' : '#000',
            border: 'none', borderRadius: 'var(--radius-md)',
            fontWeight: 700, fontSize: '0.875rem', cursor: 'pointer',
            transition: 'background var(--transition-base)',
            fontFamily: 'var(--font-body)',
          }}>
            <Save size={15} />
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  )
}
