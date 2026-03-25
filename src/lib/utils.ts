export function formatDate(dateStr: string, opts?: Intl.DateTimeFormatOptions): string {
  return new Date(dateStr).toLocaleDateString('en-GB', opts ?? { day: 'numeric', month: 'short', year: 'numeric' })
}

export function formatTime(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

export function formatDateTime(dateStr: string): string {
  return `${formatDate(dateStr)} · ${formatTime(dateStr)}`
}

export function getStatusVariant(status: string): 'success' | 'warning' | 'danger' | 'info' | 'neutral' {
  switch (status) {
    case 'Active': case 'Completed': case 'Accepted': return 'success'
    case 'Draft': case 'Scheduled': case 'Pending': return 'warning'
    case 'Cancelled': case 'Disqualified': case 'Declined': case 'Suspended': return 'danger'
    case 'Live': return 'danger'
    case 'Postponed': return 'info'
    default: return 'neutral'
  }
}

export function initials(firstName: string, lastName: string): string {
  return `${firstName[0]}${lastName[0]}`.toUpperCase()
}

export function goalDiffDisplay(gd: number): string {
  return gd > 0 ? `+${gd}` : `${gd}`
}
