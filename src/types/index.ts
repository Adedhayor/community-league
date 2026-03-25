export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  profilePictureUrl?: string
  isEmailVerified: boolean
  createdAt: string
  updatedAt: string
  isActive: boolean
}

export interface League {
  id: string
  name: string
  description?: string
  sportType: string
  ownerId: string
  logoUrl?: string
  bannerUrl?: string
  startDate: string
  endDate?: string
  status: 'Draft' | 'Active' | 'Completed' | 'Cancelled'
  maxTeams?: number
  rules?: string
  location?: string
  pointsForWin: number
  pointsForDraw: number
  pointsForLoss: number
  createdAt: string
  updatedAt: string
  isActive: boolean
}

export interface LeagueMember {
  id: string
  leagueId: string
  userId: string
  role: 'Owner' | 'TeamLead' | 'Player'
  teamId?: string
  invitedByUserId?: string
  invitationStatus: 'Pending' | 'Accepted' | 'Declined'
  invitedAt: string
  joinedAt?: string
  createdAt: string
}

export interface Team {
  id: string
  leagueId: string
  name: string
  teamLeadId: string
  primaryColor: string
  secondaryColor?: string
  logoUrl?: string
  homeGround?: string
  founded?: string
  description?: string
  status: 'Active' | 'Withdrawn' | 'Disqualified'
  createdAt: string
  updatedAt: string
  isActive: boolean
}

export interface Player {
  id: string
  userId?: string
  teamId: string
  leagueId: string
  firstName: string
  lastName: string
  email: string
  jerseyNumber?: number
  position?: 'Goalkeeper' | 'Defender' | 'Midfielder' | 'Forward'
  dateOfBirth?: string
  nationality?: string
  profilePictureUrl?: string
  status: 'Active' | 'Suspended' | 'Inactive'
  invitationStatus: 'Pending' | 'Accepted' | 'Declined'
  createdAt: string
  updatedAt: string
}

export interface Match {
  id: string
  leagueId: string
  homeTeamId: string
  awayTeamId: string
  scheduledAt: string
  venue?: string
  status: 'Scheduled' | 'Live' | 'Completed' | 'Postponed' | 'Cancelled'
  homeScore: number
  awayScore: number
  startedAt?: string
  endedAt?: string
  referee?: string
  notes?: string
  createdByUserId: string
  createdAt: string
  updatedAt: string
}

export interface MatchEvent {
  id: string
  matchId: string
  leagueId: string
  teamId: string
  playerId?: string
  secondaryPlayerId?: string
  eventType: 'Goal' | 'YellowCard' | 'RedCard' | 'Substitution'
  minute: number
  isOwnGoal?: boolean
  isPenalty?: boolean
  notes?: string
  createdByUserId: string
  createdAt: string
  updatedAt: string
}

export interface LeagueStanding {
  id: string
  leagueId: string
  teamId: string
  played: number
  won: number
  drawn: number
  lost: number
  goalsFor: number
  goalsAgainst: number
  goalDifference: number
  points: number
  form: ('W' | 'D' | 'L')[]
  lastUpdatedAt: string
}

export interface PlayerStats {
  id: string
  leagueId: string
  teamId: string
  playerId: string
  goals: number
  assists: number
  yellowCards: number
  redCards: number
  appearances: number
  lastUpdatedAt: string
}
