import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Trash2 } from 'lucide-react'

type Step = 1 | 2 | 3

interface LeadRow { teamName: string; email: string }

export default function CreateLeague() {
  const [step, setStep] = useState<Step>(1)
  const navigate = useNavigate()

  // Step 1
  const [name, setName] = useState('')
  const [sport, setSport] = useState('Soccer')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [location, setLocation] = useState('')
  const [description, setDescription] = useState('')

  // Step 2
  const [pointsWin, setPointsWin] = useState('3')
  const [pointsDraw, setPointsDraw] = useState('1')
  const [pointsLoss, setPointsLoss] = useState('0')
  const [maxTeams, setMaxTeams] = useState('')
  const [rules, setRules] = useState('')

  // Step 3
  const [leads, setLeads] = useState<LeadRow[]>([{ teamName: '', email: '' }])

  const steps = [
    { n: 1, label: 'Basics' },
    { n: 2, label: 'Rules & Branding' },
    { n: 3, label: 'Invite Leads' },
  ]

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '0.625rem 0.875rem',
    background: '#fff', border: '1px solid var(--color-border-light)',
    borderRadius: 'var(--radius-md)', color: 'var(--color-text-dark)',
    fontSize: '0.875rem', outline: 'none', boxSizing: 'border-box',
    fontFamily: 'var(--font-body)',
    transition: 'border-color var(--transition-fast)',
  }

  const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: '0.8rem', fontWeight: 600,
    color: 'var(--color-text-dark-secondary)', marginBottom: '0.375rem',
  }

  const addLead = () => setLeads(prev => [...prev, { teamName: '', email: '' }])
  const removeLead = (i: number) => setLeads(prev => prev.filter((_, idx) => idx !== i))
  const updateLead = (i: number, field: keyof LeadRow, value: string) => {
    setLeads(prev => prev.map((r, idx) => idx === i ? { ...r, [field]: value } : r))
  }

  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      <h1 style={{ margin: '0 0 0.25rem', fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-text-dark)', letterSpacing: '-0.03em' }}>Create a League</h1>
      <p style={{ margin: '0 0 2rem', color: 'var(--color-text-dark-secondary)', fontSize: '0.875rem' }}>Get your league set up in under 2 minutes.</p>

      {/* Progress bar */}
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
          {steps.map(s => (
            <div key={s.n} style={{ flex: 1, height: 4, borderRadius: 2, background: step >= s.n ? 'var(--color-accent)' : 'var(--color-border-light)', transition: 'background var(--transition-base)' }} />
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          {steps.map(s => (
            <span key={s.n} style={{ fontSize: '0.72rem', fontWeight: 600, color: step >= s.n ? 'var(--color-accent)' : 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{s.label}</span>
          ))}
        </div>
      </div>

      {/* Card */}
      <div style={{ background: '#fff', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-xl)', padding: '2rem', boxShadow: 'var(--shadow-sm)' }}>

        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.125rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-text-dark)', letterSpacing: '-0.02em' }}>League Basics</h2>
            <div>
              <label style={labelStyle}>League Name <span style={{ color: 'var(--color-danger)' }}>*</span></label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. OPTIMUS League" required style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Sport</label>
              <select value={sport} onChange={e => setSport(e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }}>
                <option>Soccer</option>
                <option>Basketball</option>
                <option>Volleyball</option>
              </select>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label style={labelStyle}>Start Date <span style={{ color: 'var(--color-danger)' }}>*</span></label>
                <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} required style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>End Date <span style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}>(optional)</span></label>
                <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} style={inputStyle} />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Location</label>
              <input value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. Ikeja, Lagos" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Description</label>
              <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="What's this league about?" rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.125rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-text-dark)', letterSpacing: '-0.02em' }}>Rules &amp; Branding</h2>
            <div>
              <label style={{ ...labelStyle, marginBottom: '0.625rem' }}>Points System</label>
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
              <label style={labelStyle}>Max Teams <span style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}>(optional)</span></label>
              <input type="number" min="2" max="32" value={maxTeams} onChange={e => setMaxTeams(e.target.value)} placeholder="e.g. 8" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Logo Upload <span style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}>(optional)</span></label>
              <div style={{ border: '2px dashed var(--color-border-light)', borderRadius: 'var(--radius-md)', padding: '1.5rem', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.825rem', cursor: 'pointer' }}>
                Click to upload league logo
              </div>
            </div>
            <div>
              <label style={labelStyle}>Rules &amp; Regulations <span style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}>(optional)</span></label>
              <textarea value={rules} onChange={e => setRules(e.target.value)} placeholder="Any special rules for your league..." rows={4} style={{ ...inputStyle, resize: 'vertical' }} />
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.125rem' }}>
            <div>
              <h2 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-text-dark)', letterSpacing: '-0.02em' }}>Invite Team Leads</h2>
              <p style={{ margin: 0, fontSize: '0.825rem', color: 'var(--color-text-dark-secondary)' }}>Assign team names and invite leads by email. They'll get an invite link.</p>
            </div>
            {leads.map((row, i) => (
              <div key={i} style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-end' }}>
                <div style={{ flex: 1 }}>
                  <label style={labelStyle}>Team Name</label>
                  <input value={row.teamName} onChange={e => updateLead(i, 'teamName', e.target.value)} placeholder="e.g. Phoenix FC" style={inputStyle} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={labelStyle}>Team Lead Email</label>
                  <input type="email" value={row.email} onChange={e => updateLead(i, 'email', e.target.value)} placeholder="lead@example.com" style={inputStyle} />
                </div>
                {leads.length > 1 && (
                  <button onClick={() => removeLead(i)} style={{ padding: '0.625rem', background: 'none', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-md)', cursor: 'pointer', color: 'var(--color-danger)', flexShrink: 0 }} aria-label="Remove row">
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            ))}
            <button onClick={addLead} style={{
              padding: '0.625rem 1rem', background: 'transparent',
              border: '2px dashed var(--color-border-light)',
              borderRadius: 'var(--radius-md)', cursor: 'pointer',
              color: 'var(--color-text-dark-secondary)', fontWeight: 600, fontSize: '0.825rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.375rem',
              transition: 'border-color var(--transition-fast), color var(--transition-fast)',
              fontFamily: 'var(--font-body)',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-accent)'; e.currentTarget.style.color = 'var(--color-accent)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border-light)'; e.currentTarget.style.color = 'var(--color-text-dark-secondary)' }}
            >
              <Plus size={15} />Add another team
            </button>
          </div>
        )}
      </div>

      {/* Navigation buttons */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', gap: '0.75rem' }}>
        {step > 1 ? (
          <button onClick={() => setStep(s => (s - 1) as Step)} style={{ padding: '0.625rem 1.25rem', background: 'transparent', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-md)', color: 'var(--color-text-dark-secondary)', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
            ← Back
          </button>
        ) : (
          <div />
        )}
        <div style={{ display: 'flex', gap: '0.625rem' }}>
          {step === 3 && (
            <button onClick={() => navigate('/dashboard')} style={{ padding: '0.625rem 1.25rem', background: 'transparent', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-md)', color: 'var(--color-text-dark-secondary)', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
              Skip for now
            </button>
          )}
          <button
            onClick={() => step < 3 ? setStep(s => (s + 1) as Step) : navigate('/dashboard')}
            style={{ padding: '0.625rem 1.5rem', background: 'var(--color-accent)', color: '#000', border: 'none', borderRadius: 'var(--radius-md)', fontWeight: 700, fontSize: '0.875rem', cursor: 'pointer', fontFamily: 'var(--font-body)' }}
          >
            {step === 3 ? 'Send Invites →' : 'Continue →'}
          </button>
        </div>
      </div>
    </div>
  )
}
