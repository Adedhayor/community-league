import type { League, Team, Player, Match, MatchEvent, LeagueStanding, PlayerStats, User } from '../types'

// ─── Users ────────────────────────────────────────────────────────────────────

export const mockUsers: User[] = [
  { id: 'user-001', firstName: 'Emeka', lastName: 'Okafor', email: 'emeka@example.com', isEmailVerified: true, createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-01-01T00:00:00Z', isActive: true },
  { id: 'user-002', firstName: 'Tunde', lastName: 'Adeyemi', email: 'tunde@example.com', isEmailVerified: true, createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-01-01T00:00:00Z', isActive: true },
  { id: 'user-003', firstName: 'Chidi', lastName: 'Nwosu', email: 'chidi@example.com', isEmailVerified: true, createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-01-01T00:00:00Z', isActive: true },
  { id: 'user-004', firstName: 'Segun', lastName: 'Bakare', email: 'segun@example.com', isEmailVerified: true, createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-01-01T00:00:00Z', isActive: true },
  { id: 'user-005', firstName: 'Biodun', lastName: 'Fasanya', email: 'biodun@example.com', isEmailVerified: true, createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-01-01T00:00:00Z', isActive: true },
  { id: 'user-006', firstName: 'Kunle', lastName: 'Ogundimu', email: 'kunle@example.com', isEmailVerified: true, createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-01-01T00:00:00Z', isActive: true },
  { id: 'user-007', firstName: 'Femi', lastName: 'Adesanya', email: 'femi@example.com', isEmailVerified: true, createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-01-01T00:00:00Z', isActive: true },
  { id: 'user-008', firstName: 'Ayo', lastName: 'Coker', email: 'ayo@example.com', isEmailVerified: true, createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-01-01T00:00:00Z', isActive: true },
]

// ─── League ───────────────────────────────────────────────────────────────────

export const mockLeague: League = {
  id: 'optimus-league',
  name: 'OPTIMUS League',
  description: 'The premier grassroots football league in Ikeja, Lagos. Competitive, professional, community-driven.',
  sportType: 'soccer',
  ownerId: 'user-001',
  startDate: '2025-02-01T00:00:00Z',
  endDate: '2025-07-31T00:00:00Z',
  status: 'Active',
  maxTeams: 8,
  location: 'Ikeja, Lagos',
  rules: 'All matches are 90 minutes. Yellow cards accumulate across the season — 3 yellows = 1 match ban. Referees\' decisions are final.',
  pointsForWin: 3,
  pointsForDraw: 1,
  pointsForLoss: 0,
  createdAt: '2025-01-15T00:00:00Z',
  updatedAt: '2025-03-01T00:00:00Z',
  isActive: true,
}

// ─── Teams ────────────────────────────────────────────────────────────────────

export const mockTeams: Team[] = [
  {
    id: 'team-phoenix',
    leagueId: 'optimus-league',
    name: 'Phoenix FC',
    teamLeadId: 'user-001',
    primaryColor: '#E53E3E',
    secondaryColor: '#FFF',
    homeGround: 'Onikan Stadium',
    founded: '2019',
    description: 'Rising from the ashes, Phoenix FC plays an attacking brand of football.',
    status: 'Active',
    createdAt: '2025-01-20T00:00:00Z',
    updatedAt: '2025-01-20T00:00:00Z',
    isActive: true,
  },
  {
    id: 'team-warriors',
    leagueId: 'optimus-league',
    name: 'Lagos Warriors',
    teamLeadId: 'user-002',
    primaryColor: '#2B6CB0',
    secondaryColor: '#FFF',
    homeGround: 'Agege Stadium',
    founded: '2018',
    description: 'Defensive giants. Hard to break down, clinical on the counter.',
    status: 'Active',
    createdAt: '2025-01-20T00:00:00Z',
    updatedAt: '2025-01-20T00:00:00Z',
    isActive: true,
  },
  {
    id: 'team-eagles',
    leagueId: 'optimus-league',
    name: 'Ikeja Eagles',
    teamLeadId: 'user-003',
    primaryColor: '#276749',
    secondaryColor: '#FED7AA',
    homeGround: 'Ikeja City Mall Ground',
    founded: '2020',
    description: 'Home-grown talent from the streets of Ikeja.',
    status: 'Active',
    createdAt: '2025-01-20T00:00:00Z',
    updatedAt: '2025-01-20T00:00:00Z',
    isActive: true,
  },
  {
    id: 'team-lions',
    leagueId: 'optimus-league',
    name: 'Mushin Lions',
    teamLeadId: 'user-004',
    primaryColor: '#B7791F',
    secondaryColor: '#000',
    homeGround: 'Mushin Community Pitch',
    founded: '2017',
    description: 'Experienced squad with veterans who know how to win tight games.',
    status: 'Active',
    createdAt: '2025-01-20T00:00:00Z',
    updatedAt: '2025-01-20T00:00:00Z',
    isActive: true,
  },
  {
    id: 'team-spartans',
    leagueId: 'optimus-league',
    name: 'Surulere Spartans',
    teamLeadId: 'user-005',
    primaryColor: '#553C9A',
    secondaryColor: '#FFF',
    homeGround: 'National Stadium Pitch B',
    founded: '2021',
    description: 'Young and hungry. Built for the future.',
    status: 'Active',
    createdAt: '2025-01-20T00:00:00Z',
    updatedAt: '2025-01-20T00:00:00Z',
    isActive: true,
  },
  {
    id: 'team-rangers',
    leagueId: 'optimus-league',
    name: 'Yaba Rangers',
    teamLeadId: 'user-006',
    primaryColor: '#2C7A7B',
    secondaryColor: '#FFF',
    homeGround: 'Yaba Tech Ground',
    founded: '2019',
    description: 'Technical, possession-based football inspired by the university culture.',
    status: 'Active',
    createdAt: '2025-01-20T00:00:00Z',
    updatedAt: '2025-01-20T00:00:00Z',
    isActive: true,
  },
  {
    id: 'team-united',
    leagueId: 'optimus-league',
    name: 'Ikorodu United',
    teamLeadId: 'user-007',
    primaryColor: '#C53030',
    secondaryColor: '#1A202C',
    homeGround: 'Ikorodu Town Ground',
    founded: '2016',
    description: 'The old guard. Three-time champions in previous editions.',
    status: 'Active',
    createdAt: '2025-01-20T00:00:00Z',
    updatedAt: '2025-01-20T00:00:00Z',
    isActive: true,
  },
  {
    id: 'team-falcons',
    leagueId: 'optimus-league',
    name: 'Oshodi Falcons',
    teamLeadId: 'user-008',
    primaryColor: '#E67E22',
    secondaryColor: '#FFF',
    homeGround: 'Oshodi Mini Stadium',
    founded: '2022',
    description: 'The newcomers proving everyone wrong with their direct, physical play.',
    status: 'Active',
    createdAt: '2025-01-20T00:00:00Z',
    updatedAt: '2025-01-20T00:00:00Z',
    isActive: true,
  },
]

// ─── Players ──────────────────────────────────────────────────────────────────

export const mockPlayers: Player[] = [
  // Phoenix FC
  { id: 'p-001', teamId: 'team-phoenix', leagueId: 'optimus-league', firstName: 'Chukwuemeka', lastName: 'Obi', email: 'c.obi@example.com', jerseyNumber: 1, position: 'Goalkeeper', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-002', teamId: 'team-phoenix', leagueId: 'optimus-league', firstName: 'Tochukwu', lastName: 'Eze', email: 't.eze@example.com', jerseyNumber: 5, position: 'Defender', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-003', teamId: 'team-phoenix', leagueId: 'optimus-league', firstName: 'Adewale', lastName: 'Fashola', email: 'a.fashola@example.com', jerseyNumber: 8, position: 'Midfielder', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-004', teamId: 'team-phoenix', leagueId: 'optimus-league', firstName: 'Babatunde', lastName: 'Alabi', email: 'b.alabi@example.com', jerseyNumber: 9, position: 'Forward', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-005', teamId: 'team-phoenix', leagueId: 'optimus-league', firstName: 'Onyeka', lastName: 'Igwe', email: 'o.igwe@example.com', jerseyNumber: 11, position: 'Forward', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-006', teamId: 'team-phoenix', leagueId: 'optimus-league', firstName: 'Kehinde', lastName: 'Oladele', email: 'k.oladele@example.com', jerseyNumber: 7, position: 'Midfielder', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },

  // Lagos Warriors
  { id: 'p-007', teamId: 'team-warriors', leagueId: 'optimus-league', firstName: 'Ikenna', lastName: 'Mbah', email: 'i.mbah@example.com', jerseyNumber: 1, position: 'Goalkeeper', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-008', teamId: 'team-warriors', leagueId: 'optimus-league', firstName: 'Rotimi', lastName: 'Adegoke', email: 'r.adegoke@example.com', jerseyNumber: 4, position: 'Defender', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-009', teamId: 'team-warriors', leagueId: 'optimus-league', firstName: 'Gbenga', lastName: 'Ogunleye', email: 'g.ogunleye@example.com', jerseyNumber: 6, position: 'Midfielder', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-010', teamId: 'team-warriors', leagueId: 'optimus-league', firstName: 'Olumide', lastName: 'Taiwo', email: 'o.taiwo@example.com', jerseyNumber: 10, position: 'Forward', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-011', teamId: 'team-warriors', leagueId: 'optimus-league', firstName: 'Nnamdi', lastName: 'Okeke', email: 'n.okeke@example.com', jerseyNumber: 9, position: 'Forward', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-012', teamId: 'team-warriors', leagueId: 'optimus-league', firstName: 'Damilola', lastName: 'Benson', email: 'd.benson@example.com', jerseyNumber: 3, position: 'Defender', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },

  // Ikeja Eagles
  { id: 'p-013', teamId: 'team-eagles', leagueId: 'optimus-league', firstName: 'Ifeanyi', lastName: 'Okonkwo', email: 'i.okonkwo@example.com', jerseyNumber: 1, position: 'Goalkeeper', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-014', teamId: 'team-eagles', leagueId: 'optimus-league', firstName: 'Temitope', lastName: 'Salami', email: 't.salami@example.com', jerseyNumber: 7, position: 'Midfielder', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-015', teamId: 'team-eagles', leagueId: 'optimus-league', firstName: 'Emeka', lastName: 'Udeze', email: 'e.udeze@example.com', jerseyNumber: 9, position: 'Forward', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-016', teamId: 'team-eagles', leagueId: 'optimus-league', firstName: 'Olawale', lastName: 'Adetoye', email: 'o.adetoye@example.com', jerseyNumber: 5, position: 'Defender', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-017', teamId: 'team-eagles', leagueId: 'optimus-league', firstName: 'Uche', lastName: 'Amadi', email: 'u.amadi@example.com', jerseyNumber: 11, position: 'Forward', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-018', teamId: 'team-eagles', leagueId: 'optimus-league', firstName: 'Kayode', lastName: 'Owoeye', email: 'k.owoeye@example.com', jerseyNumber: 8, position: 'Midfielder', nationality: 'Nigerian', status: 'Suspended', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },

  // Mushin Lions
  { id: 'p-019', teamId: 'team-lions', leagueId: 'optimus-league', firstName: 'Chibuike', lastName: 'Agu', email: 'c.agu@example.com', jerseyNumber: 1, position: 'Goalkeeper', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-020', teamId: 'team-lions', leagueId: 'optimus-league', firstName: 'Abolaji', lastName: 'Musa', email: 'a.musa@example.com', jerseyNumber: 10, position: 'Midfielder', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-021', teamId: 'team-lions', leagueId: 'optimus-league', firstName: 'Teslim', lastName: 'Balogun', email: 't.balogun@example.com', jerseyNumber: 9, position: 'Forward', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-022', teamId: 'team-lions', leagueId: 'optimus-league', firstName: 'Wale', lastName: 'Odukoya', email: 'w.odukoya@example.com', jerseyNumber: 4, position: 'Defender', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-023', teamId: 'team-lions', leagueId: 'optimus-league', firstName: 'Seun', lastName: 'Lawal', email: 's.lawal@example.com', jerseyNumber: 7, position: 'Midfielder', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-024', teamId: 'team-lions', leagueId: 'optimus-league', firstName: 'Okechukwu', lastName: 'Nze', email: 'o.nze@example.com', jerseyNumber: 6, position: 'Defender', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },

  // Surulere Spartans
  { id: 'p-025', teamId: 'team-spartans', leagueId: 'optimus-league', firstName: 'Tobi', lastName: 'Ayodele', email: 't.ayodele@example.com', jerseyNumber: 1, position: 'Goalkeeper', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-026', teamId: 'team-spartans', leagueId: 'optimus-league', firstName: 'Desmond', lastName: 'Egwu', email: 'd.egwu@example.com', jerseyNumber: 10, position: 'Midfielder', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-027', teamId: 'team-spartans', leagueId: 'optimus-league', firstName: 'Festus', lastName: 'Nwachukwu', email: 'f.nwachukwu@example.com', jerseyNumber: 9, position: 'Forward', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-028', teamId: 'team-spartans', leagueId: 'optimus-league', firstName: 'Akin', lastName: 'Oduola', email: 'a.oduola@example.com', jerseyNumber: 5, position: 'Defender', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-029', teamId: 'team-spartans', leagueId: 'optimus-league', firstName: 'Jide', lastName: 'Adebisi', email: 'j.adebisi@example.com', jerseyNumber: 11, position: 'Forward', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-030', teamId: 'team-spartans', leagueId: 'optimus-league', firstName: 'Sola', lastName: 'Obi', email: 's.obi@example.com', jerseyNumber: 8, position: 'Midfielder', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },

  // Yaba Rangers
  { id: 'p-031', teamId: 'team-rangers', leagueId: 'optimus-league', firstName: 'Niyi', lastName: 'Adekoya', email: 'n.adekoya@example.com', jerseyNumber: 1, position: 'Goalkeeper', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-032', teamId: 'team-rangers', leagueId: 'optimus-league', firstName: 'Chike', lastName: 'Osei', email: 'c.osei@example.com', jerseyNumber: 10, position: 'Midfielder', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-033', teamId: 'team-rangers', leagueId: 'optimus-league', firstName: 'Lanre', lastName: 'Afolabi', email: 'l.afolabi@example.com', jerseyNumber: 9, position: 'Forward', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-034', teamId: 'team-rangers', leagueId: 'optimus-league', firstName: 'Sunday', lastName: 'Ihejirika', email: 's.ihejirika@example.com', jerseyNumber: 6, position: 'Defender', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-035', teamId: 'team-rangers', leagueId: 'optimus-league', firstName: 'Bayo', lastName: 'Ogundimu', email: 'b.ogundimu@example.com', jerseyNumber: 7, position: 'Midfielder', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-036', teamId: 'team-rangers', leagueId: 'optimus-league', firstName: 'Emeka', lastName: 'Chukwu', email: 'e.chukwu@example.com', jerseyNumber: 4, position: 'Defender', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },

  // Ikorodu United
  { id: 'p-037', teamId: 'team-united', leagueId: 'optimus-league', firstName: 'Celestine', lastName: 'Okafor', email: 'c.okafor@example.com', jerseyNumber: 1, position: 'Goalkeeper', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-038', teamId: 'team-united', leagueId: 'optimus-league', firstName: 'Hakeem', lastName: 'Olawale', email: 'h.olawale@example.com', jerseyNumber: 10, position: 'Midfielder', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-039', teamId: 'team-united', leagueId: 'optimus-league', firstName: 'Pius', lastName: 'Agbor', email: 'p.agbor@example.com', jerseyNumber: 9, position: 'Forward', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-040', teamId: 'team-united', leagueId: 'optimus-league', firstName: 'Efe', lastName: 'Ovie', email: 'e.ovie@example.com', jerseyNumber: 5, position: 'Defender', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-041', teamId: 'team-united', leagueId: 'optimus-league', firstName: 'Obinna', lastName: 'Nnaji', email: 'o.nnaji@example.com', jerseyNumber: 11, position: 'Forward', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-042', teamId: 'team-united', leagueId: 'optimus-league', firstName: 'Dele', lastName: 'Soremekun', email: 'd.soremekun@example.com', jerseyNumber: 7, position: 'Midfielder', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },

  // Oshodi Falcons
  { id: 'p-043', teamId: 'team-falcons', leagueId: 'optimus-league', firstName: 'Damola', lastName: 'Akintola', email: 'd.akintola@example.com', jerseyNumber: 1, position: 'Goalkeeper', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-044', teamId: 'team-falcons', leagueId: 'optimus-league', firstName: 'Leke', lastName: 'Omotunde', email: 'l.omotunde@example.com', jerseyNumber: 10, position: 'Midfielder', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-045', teamId: 'team-falcons', leagueId: 'optimus-league', firstName: 'Taiwo', lastName: 'Adeniyi', email: 't.adeniyi@example.com', jerseyNumber: 9, position: 'Forward', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-046', teamId: 'team-falcons', leagueId: 'optimus-league', firstName: 'Chibuzor', lastName: 'Eze', email: 'c.eze@example.com', jerseyNumber: 6, position: 'Defender', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-047', teamId: 'team-falcons', leagueId: 'optimus-league', firstName: 'Tunji', lastName: 'Osoba', email: 't.osoba@example.com', jerseyNumber: 11, position: 'Forward', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
  { id: 'p-048', teamId: 'team-falcons', leagueId: 'optimus-league', firstName: 'Kola', lastName: 'Bankole', email: 'k.bankole@example.com', jerseyNumber: 8, position: 'Midfielder', nationality: 'Nigerian', status: 'Active', invitationStatus: 'Accepted', createdAt: '2025-01-22T00:00:00Z', updatedAt: '2025-01-22T00:00:00Z' },
]

// ─── Matches ──────────────────────────────────────────────────────────────────

export const mockMatches: Match[] = [
  // Matchday 1
  { id: 'm-001', leagueId: 'optimus-league', homeTeamId: 'team-phoenix', awayTeamId: 'team-warriors', scheduledAt: '2025-02-08T15:00:00Z', venue: 'Onikan Stadium', status: 'Completed', homeScore: 3, awayScore: 1, startedAt: '2025-02-08T15:05:00Z', endedAt: '2025-02-08T16:55:00Z', referee: 'Mr. Kehinde Bello', createdByUserId: 'user-001', createdAt: '2025-01-25T00:00:00Z', updatedAt: '2025-02-08T17:00:00Z' },
  { id: 'm-002', leagueId: 'optimus-league', homeTeamId: 'team-eagles', awayTeamId: 'team-lions', scheduledAt: '2025-02-08T17:00:00Z', venue: 'Ikeja City Mall Ground', status: 'Completed', homeScore: 1, awayScore: 1, startedAt: '2025-02-08T17:05:00Z', endedAt: '2025-02-08T18:55:00Z', referee: 'Mr. Sola Martins', createdByUserId: 'user-003', createdAt: '2025-01-25T00:00:00Z', updatedAt: '2025-02-08T19:00:00Z' },
  { id: 'm-003', leagueId: 'optimus-league', homeTeamId: 'team-spartans', awayTeamId: 'team-rangers', scheduledAt: '2025-02-09T15:00:00Z', venue: 'National Stadium Pitch B', status: 'Completed', homeScore: 2, awayScore: 2, startedAt: '2025-02-09T15:05:00Z', endedAt: '2025-02-09T16:55:00Z', referee: 'Mr. Femi Adeoye', createdByUserId: 'user-005', createdAt: '2025-01-25T00:00:00Z', updatedAt: '2025-02-09T17:00:00Z' },
  { id: 'm-004', leagueId: 'optimus-league', homeTeamId: 'team-united', awayTeamId: 'team-falcons', scheduledAt: '2025-02-09T17:00:00Z', venue: 'Ikorodu Town Ground', status: 'Completed', homeScore: 2, awayScore: 0, startedAt: '2025-02-09T17:05:00Z', endedAt: '2025-02-09T18:55:00Z', referee: 'Mr. Chidi Ugwu', createdByUserId: 'user-007', createdAt: '2025-01-25T00:00:00Z', updatedAt: '2025-02-09T19:00:00Z' },

  // Matchday 2
  { id: 'm-005', leagueId: 'optimus-league', homeTeamId: 'team-warriors', awayTeamId: 'team-eagles', scheduledAt: '2025-02-15T15:00:00Z', venue: 'Agege Stadium', status: 'Completed', homeScore: 0, awayScore: 2, startedAt: '2025-02-15T15:05:00Z', endedAt: '2025-02-15T16:55:00Z', referee: 'Mr. Kehinde Bello', createdByUserId: 'user-002', createdAt: '2025-02-01T00:00:00Z', updatedAt: '2025-02-15T17:00:00Z' },
  { id: 'm-006', leagueId: 'optimus-league', homeTeamId: 'team-lions', awayTeamId: 'team-spartans', scheduledAt: '2025-02-15T17:00:00Z', venue: 'Mushin Community Pitch', status: 'Completed', homeScore: 3, awayScore: 0, startedAt: '2025-02-15T17:05:00Z', endedAt: '2025-02-15T18:55:00Z', referee: 'Mr. Sola Martins', createdByUserId: 'user-004', createdAt: '2025-02-01T00:00:00Z', updatedAt: '2025-02-15T19:00:00Z' },
  { id: 'm-007', leagueId: 'optimus-league', homeTeamId: 'team-rangers', awayTeamId: 'team-united', scheduledAt: '2025-02-16T15:00:00Z', venue: 'Yaba Tech Ground', status: 'Completed', homeScore: 1, awayScore: 3, startedAt: '2025-02-16T15:05:00Z', endedAt: '2025-02-16T16:55:00Z', referee: 'Mr. Femi Adeoye', createdByUserId: 'user-006', createdAt: '2025-02-01T00:00:00Z', updatedAt: '2025-02-16T17:00:00Z' },
  { id: 'm-008', leagueId: 'optimus-league', homeTeamId: 'team-falcons', awayTeamId: 'team-phoenix', scheduledAt: '2025-02-16T17:00:00Z', venue: 'Oshodi Mini Stadium', status: 'Completed', homeScore: 1, awayScore: 2, startedAt: '2025-02-16T17:05:00Z', endedAt: '2025-02-16T18:55:00Z', referee: 'Mr. Chidi Ugwu', createdByUserId: 'user-008', createdAt: '2025-02-01T00:00:00Z', updatedAt: '2025-02-16T19:00:00Z' },

  // Matchday 3
  { id: 'm-009', leagueId: 'optimus-league', homeTeamId: 'team-phoenix', awayTeamId: 'team-eagles', scheduledAt: '2025-02-22T15:00:00Z', venue: 'Onikan Stadium', status: 'Completed', homeScore: 2, awayScore: 1, startedAt: '2025-02-22T15:05:00Z', endedAt: '2025-02-22T16:55:00Z', referee: 'Mr. Kehinde Bello', createdByUserId: 'user-001', createdAt: '2025-02-08T00:00:00Z', updatedAt: '2025-02-22T17:00:00Z' },
  { id: 'm-010', leagueId: 'optimus-league', homeTeamId: 'team-united', awayTeamId: 'team-warriors', scheduledAt: '2025-02-22T17:00:00Z', venue: 'Ikorodu Town Ground', status: 'Completed', homeScore: 1, awayScore: 0, startedAt: '2025-02-22T17:05:00Z', endedAt: '2025-02-22T18:55:00Z', referee: 'Mr. Sola Martins', createdByUserId: 'user-007', createdAt: '2025-02-08T00:00:00Z', updatedAt: '2025-02-22T19:00:00Z' },
  { id: 'm-011', leagueId: 'optimus-league', homeTeamId: 'team-lions', awayTeamId: 'team-falcons', scheduledAt: '2025-02-23T15:00:00Z', venue: 'Mushin Community Pitch', status: 'Completed', homeScore: 2, awayScore: 2, startedAt: '2025-02-23T15:05:00Z', endedAt: '2025-02-23T16:55:00Z', referee: 'Mr. Femi Adeoye', createdByUserId: 'user-004', createdAt: '2025-02-08T00:00:00Z', updatedAt: '2025-02-23T17:00:00Z' },
  { id: 'm-012', leagueId: 'optimus-league', homeTeamId: 'team-spartans', awayTeamId: 'team-rangers', scheduledAt: '2025-02-23T17:00:00Z', venue: 'National Stadium Pitch B', status: 'Completed', homeScore: 1, awayScore: 0, startedAt: '2025-02-23T17:05:00Z', endedAt: '2025-02-23T18:55:00Z', referee: 'Mr. Chidi Ugwu', createdByUserId: 'user-005', createdAt: '2025-02-08T00:00:00Z', updatedAt: '2025-02-23T19:00:00Z' },

  // Matchday 4
  { id: 'm-013', leagueId: 'optimus-league', homeTeamId: 'team-eagles', awayTeamId: 'team-united', scheduledAt: '2025-03-01T15:00:00Z', venue: 'Ikeja City Mall Ground', status: 'Completed', homeScore: 0, awayScore: 1, startedAt: '2025-03-01T15:05:00Z', endedAt: '2025-03-01T16:55:00Z', referee: 'Mr. Kehinde Bello', createdByUserId: 'user-003', createdAt: '2025-02-15T00:00:00Z', updatedAt: '2025-03-01T17:00:00Z' },
  { id: 'm-014', leagueId: 'optimus-league', homeTeamId: 'team-warriors', awayTeamId: 'team-lions', scheduledAt: '2025-03-01T17:00:00Z', venue: 'Agege Stadium', status: 'Completed', homeScore: 2, awayScore: 1, startedAt: '2025-03-01T17:05:00Z', endedAt: '2025-03-01T18:55:00Z', referee: 'Mr. Sola Martins', createdByUserId: 'user-002', createdAt: '2025-02-15T00:00:00Z', updatedAt: '2025-03-01T19:00:00Z' },
  { id: 'm-015', leagueId: 'optimus-league', homeTeamId: 'team-phoenix', awayTeamId: 'team-spartans', scheduledAt: '2025-03-02T15:00:00Z', venue: 'Onikan Stadium', status: 'Completed', homeScore: 4, awayScore: 1, startedAt: '2025-03-02T15:05:00Z', endedAt: '2025-03-02T16:55:00Z', referee: 'Mr. Femi Adeoye', createdByUserId: 'user-001', createdAt: '2025-02-15T00:00:00Z', updatedAt: '2025-03-02T17:00:00Z' },

  // Upcoming
  { id: 'm-016', leagueId: 'optimus-league', homeTeamId: 'team-rangers', awayTeamId: 'team-falcons', scheduledAt: '2025-03-29T15:00:00Z', venue: 'Yaba Tech Ground', status: 'Scheduled', homeScore: 0, awayScore: 0, createdByUserId: 'user-006', createdAt: '2025-03-01T00:00:00Z', updatedAt: '2025-03-01T00:00:00Z' },
  { id: 'm-017', leagueId: 'optimus-league', homeTeamId: 'team-united', awayTeamId: 'team-phoenix', scheduledAt: '2025-03-29T17:00:00Z', venue: 'Ikorodu Town Ground', status: 'Scheduled', homeScore: 0, awayScore: 0, createdByUserId: 'user-007', createdAt: '2025-03-01T00:00:00Z', updatedAt: '2025-03-01T00:00:00Z' },
  { id: 'm-018', leagueId: 'optimus-league', homeTeamId: 'team-lions', awayTeamId: 'team-eagles', scheduledAt: '2025-03-30T15:00:00Z', venue: 'Mushin Community Pitch', status: 'Scheduled', homeScore: 0, awayScore: 0, createdByUserId: 'user-004', createdAt: '2025-03-01T00:00:00Z', updatedAt: '2025-03-01T00:00:00Z' },
]

// ─── Match Events ─────────────────────────────────────────────────────────────

export const mockMatchEvents: MatchEvent[] = [
  // m-001: Phoenix 3-1 Warriors
  { id: 'e-001', matchId: 'm-001', leagueId: 'optimus-league', teamId: 'team-phoenix', playerId: 'p-004', secondaryPlayerId: 'p-003', eventType: 'Goal', minute: 12, createdByUserId: 'user-001', createdAt: '2025-02-08T15:17:00Z', updatedAt: '2025-02-08T15:17:00Z' },
  { id: 'e-002', matchId: 'm-001', leagueId: 'optimus-league', teamId: 'team-warriors', playerId: 'p-010', eventType: 'Goal', minute: 34, createdByUserId: 'user-001', createdAt: '2025-02-08T15:39:00Z', updatedAt: '2025-02-08T15:39:00Z' },
  { id: 'e-003', matchId: 'm-001', leagueId: 'optimus-league', teamId: 'team-phoenix', playerId: 'p-005', secondaryPlayerId: 'p-006', eventType: 'Goal', minute: 58, createdByUserId: 'user-001', createdAt: '2025-02-08T16:03:00Z', updatedAt: '2025-02-08T16:03:00Z' },
  { id: 'e-004', matchId: 'm-001', leagueId: 'optimus-league', teamId: 'team-warriors', playerId: 'p-009', eventType: 'YellowCard', minute: 67, createdByUserId: 'user-001', createdAt: '2025-02-08T16:12:00Z', updatedAt: '2025-02-08T16:12:00Z' },
  { id: 'e-005', matchId: 'm-001', leagueId: 'optimus-league', teamId: 'team-phoenix', playerId: 'p-004', secondaryPlayerId: 'p-003', eventType: 'Goal', minute: 83, createdByUserId: 'user-001', createdAt: '2025-02-08T16:28:00Z', updatedAt: '2025-02-08T16:28:00Z' },

  // m-002: Eagles 1-1 Lions
  { id: 'e-006', matchId: 'm-002', leagueId: 'optimus-league', teamId: 'team-eagles', playerId: 'p-015', eventType: 'Goal', minute: 27, createdByUserId: 'user-003', createdAt: '2025-02-08T17:32:00Z', updatedAt: '2025-02-08T17:32:00Z' },
  { id: 'e-007', matchId: 'm-002', leagueId: 'optimus-league', teamId: 'team-lions', playerId: 'p-021', secondaryPlayerId: 'p-020', eventType: 'Goal', minute: 71, createdByUserId: 'user-003', createdAt: '2025-02-08T18:16:00Z', updatedAt: '2025-02-08T18:16:00Z' },
  { id: 'e-008', matchId: 'm-002', leagueId: 'optimus-league', teamId: 'team-eagles', playerId: 'p-016', eventType: 'YellowCard', minute: 88, createdByUserId: 'user-003', createdAt: '2025-02-08T18:33:00Z', updatedAt: '2025-02-08T18:33:00Z' },

  // m-003: Spartans 2-2 Rangers
  { id: 'e-009', matchId: 'm-003', leagueId: 'optimus-league', teamId: 'team-rangers', playerId: 'p-033', secondaryPlayerId: 'p-032', eventType: 'Goal', minute: 18, createdByUserId: 'user-005', createdAt: '2025-02-09T15:23:00Z', updatedAt: '2025-02-09T15:23:00Z' },
  { id: 'e-010', matchId: 'm-003', leagueId: 'optimus-league', teamId: 'team-spartans', playerId: 'p-027', eventType: 'Goal', minute: 35, createdByUserId: 'user-005', createdAt: '2025-02-09T15:40:00Z', updatedAt: '2025-02-09T15:40:00Z' },
  { id: 'e-011', matchId: 'm-003', leagueId: 'optimus-league', teamId: 'team-spartans', playerId: 'p-026', secondaryPlayerId: 'p-029', eventType: 'Goal', minute: 62, createdByUserId: 'user-005', createdAt: '2025-02-09T16:07:00Z', updatedAt: '2025-02-09T16:07:00Z' },
  { id: 'e-012', matchId: 'm-003', leagueId: 'optimus-league', teamId: 'team-rangers', playerId: 'p-035', eventType: 'Goal', minute: 79, createdByUserId: 'user-005', createdAt: '2025-02-09T16:24:00Z', updatedAt: '2025-02-09T16:24:00Z' },

  // m-004: United 2-0 Falcons
  { id: 'e-013', matchId: 'm-004', leagueId: 'optimus-league', teamId: 'team-united', playerId: 'p-039', secondaryPlayerId: 'p-038', eventType: 'Goal', minute: 44, createdByUserId: 'user-007', createdAt: '2025-02-09T17:49:00Z', updatedAt: '2025-02-09T17:49:00Z' },
  { id: 'e-014', matchId: 'm-004', leagueId: 'optimus-league', teamId: 'team-united', playerId: 'p-041', eventType: 'Goal', minute: 76, createdByUserId: 'user-007', createdAt: '2025-02-09T18:21:00Z', updatedAt: '2025-02-09T18:21:00Z' },
  { id: 'e-015', matchId: 'm-004', leagueId: 'optimus-league', teamId: 'team-falcons', playerId: 'p-046', eventType: 'YellowCard', minute: 55, createdByUserId: 'user-007', createdAt: '2025-02-09T18:00:00Z', updatedAt: '2025-02-09T18:00:00Z' },

  // m-005: Warriors 0-2 Eagles
  { id: 'e-016', matchId: 'm-005', leagueId: 'optimus-league', teamId: 'team-eagles', playerId: 'p-017', secondaryPlayerId: 'p-014', eventType: 'Goal', minute: 30, createdByUserId: 'user-002', createdAt: '2025-02-15T15:35:00Z', updatedAt: '2025-02-15T15:35:00Z' },
  { id: 'e-017', matchId: 'm-005', leagueId: 'optimus-league', teamId: 'team-eagles', playerId: 'p-015', eventType: 'Goal', minute: 65, isPenalty: true, createdByUserId: 'user-002', createdAt: '2025-02-15T16:10:00Z', updatedAt: '2025-02-15T16:10:00Z' },
  { id: 'e-018', matchId: 'm-005', leagueId: 'optimus-league', teamId: 'team-warriors', playerId: 'p-008', eventType: 'YellowCard', minute: 72, createdByUserId: 'user-002', createdAt: '2025-02-15T16:17:00Z', updatedAt: '2025-02-15T16:17:00Z' },
  { id: 'e-019', matchId: 'm-005', leagueId: 'optimus-league', teamId: 'team-warriors', playerId: 'p-012', eventType: 'RedCard', minute: 85, createdByUserId: 'user-002', createdAt: '2025-02-15T16:30:00Z', updatedAt: '2025-02-15T16:30:00Z' },

  // m-006: Lions 3-0 Spartans
  { id: 'e-020', matchId: 'm-006', leagueId: 'optimus-league', teamId: 'team-lions', playerId: 'p-021', secondaryPlayerId: 'p-023', eventType: 'Goal', minute: 11, createdByUserId: 'user-004', createdAt: '2025-02-15T17:16:00Z', updatedAt: '2025-02-15T17:16:00Z' },
  { id: 'e-021', matchId: 'm-006', leagueId: 'optimus-league', teamId: 'team-lions', playerId: 'p-020', eventType: 'Goal', minute: 48, createdByUserId: 'user-004', createdAt: '2025-02-15T17:53:00Z', updatedAt: '2025-02-15T17:53:00Z' },
  { id: 'e-022', matchId: 'm-006', leagueId: 'optimus-league', teamId: 'team-lions', playerId: 'p-021', eventType: 'Goal', minute: 81, createdByUserId: 'user-004', createdAt: '2025-02-15T18:26:00Z', updatedAt: '2025-02-15T18:26:00Z' },
  { id: 'e-023', matchId: 'm-006', leagueId: 'optimus-league', teamId: 'team-spartans', playerId: 'p-028', eventType: 'YellowCard', minute: 60, createdByUserId: 'user-004', createdAt: '2025-02-15T18:05:00Z', updatedAt: '2025-02-15T18:05:00Z' },

  // m-007: Rangers 1-3 United
  { id: 'e-024', matchId: 'm-007', leagueId: 'optimus-league', teamId: 'team-united', playerId: 'p-039', secondaryPlayerId: 'p-042', eventType: 'Goal', minute: 20, createdByUserId: 'user-006', createdAt: '2025-02-16T15:25:00Z', updatedAt: '2025-02-16T15:25:00Z' },
  { id: 'e-025', matchId: 'm-007', leagueId: 'optimus-league', teamId: 'team-rangers', playerId: 'p-033', secondaryPlayerId: 'p-035', eventType: 'Goal', minute: 41, createdByUserId: 'user-006', createdAt: '2025-02-16T15:46:00Z', updatedAt: '2025-02-16T15:46:00Z' },
  { id: 'e-026', matchId: 'm-007', leagueId: 'optimus-league', teamId: 'team-united', playerId: 'p-041', eventType: 'Goal', minute: 55, createdByUserId: 'user-006', createdAt: '2025-02-16T16:00:00Z', updatedAt: '2025-02-16T16:00:00Z' },
  { id: 'e-027', matchId: 'm-007', leagueId: 'optimus-league', teamId: 'team-united', playerId: 'p-038', secondaryPlayerId: 'p-039', eventType: 'Goal', minute: 88, createdByUserId: 'user-006', createdAt: '2025-02-16T16:33:00Z', updatedAt: '2025-02-16T16:33:00Z' },

  // m-008: Falcons 1-2 Phoenix
  { id: 'e-028', matchId: 'm-008', leagueId: 'optimus-league', teamId: 'team-phoenix', playerId: 'p-004', secondaryPlayerId: 'p-006', eventType: 'Goal', minute: 22, createdByUserId: 'user-008', createdAt: '2025-02-16T17:27:00Z', updatedAt: '2025-02-16T17:27:00Z' },
  { id: 'e-029', matchId: 'm-008', leagueId: 'optimus-league', teamId: 'team-falcons', playerId: 'p-045', eventType: 'Goal', minute: 49, createdByUserId: 'user-008', createdAt: '2025-02-16T17:54:00Z', updatedAt: '2025-02-16T17:54:00Z' },
  { id: 'e-030', matchId: 'm-008', leagueId: 'optimus-league', teamId: 'team-phoenix', playerId: 'p-005', secondaryPlayerId: 'p-003', eventType: 'Goal', minute: 74, createdByUserId: 'user-008', createdAt: '2025-02-16T18:19:00Z', updatedAt: '2025-02-16T18:19:00Z' },

  // m-009: Phoenix 2-1 Eagles
  { id: 'e-031', matchId: 'm-009', leagueId: 'optimus-league', teamId: 'team-phoenix', playerId: 'p-004', eventType: 'Goal', minute: 15, createdByUserId: 'user-001', createdAt: '2025-02-22T15:20:00Z', updatedAt: '2025-02-22T15:20:00Z' },
  { id: 'e-032', matchId: 'm-009', leagueId: 'optimus-league', teamId: 'team-eagles', playerId: 'p-015', secondaryPlayerId: 'p-017', eventType: 'Goal', minute: 50, createdByUserId: 'user-001', createdAt: '2025-02-22T15:55:00Z', updatedAt: '2025-02-22T15:55:00Z' },
  { id: 'e-033', matchId: 'm-009', leagueId: 'optimus-league', teamId: 'team-phoenix', playerId: 'p-003', eventType: 'Goal', minute: 87, createdByUserId: 'user-001', createdAt: '2025-02-22T16:32:00Z', updatedAt: '2025-02-22T16:32:00Z' },
  { id: 'e-034', matchId: 'm-009', leagueId: 'optimus-league', teamId: 'team-eagles', playerId: 'p-018', eventType: 'YellowCard', minute: 78, createdByUserId: 'user-001', createdAt: '2025-02-22T16:23:00Z', updatedAt: '2025-02-22T16:23:00Z' },

  // m-010: United 1-0 Warriors
  { id: 'e-035', matchId: 'm-010', leagueId: 'optimus-league', teamId: 'team-united', playerId: 'p-039', secondaryPlayerId: 'p-038', eventType: 'Goal', minute: 63, createdByUserId: 'user-007', createdAt: '2025-02-22T18:08:00Z', updatedAt: '2025-02-22T18:08:00Z' },
  { id: 'e-036', matchId: 'm-010', leagueId: 'optimus-league', teamId: 'team-warriors', playerId: 'p-011', eventType: 'YellowCard', minute: 70, createdByUserId: 'user-007', createdAt: '2025-02-22T18:15:00Z', updatedAt: '2025-02-22T18:15:00Z' },

  // m-011: Lions 2-2 Falcons
  { id: 'e-037', matchId: 'm-011', leagueId: 'optimus-league', teamId: 'team-lions', playerId: 'p-021', eventType: 'Goal', minute: 8, createdByUserId: 'user-004', createdAt: '2025-02-23T15:13:00Z', updatedAt: '2025-02-23T15:13:00Z' },
  { id: 'e-038', matchId: 'm-011', leagueId: 'optimus-league', teamId: 'team-falcons', playerId: 'p-045', secondaryPlayerId: 'p-044', eventType: 'Goal', minute: 33, createdByUserId: 'user-004', createdAt: '2025-02-23T15:38:00Z', updatedAt: '2025-02-23T15:38:00Z' },
  { id: 'e-039', matchId: 'm-011', leagueId: 'optimus-league', teamId: 'team-falcons', playerId: 'p-047', eventType: 'Goal', minute: 60, createdByUserId: 'user-004', createdAt: '2025-02-23T16:05:00Z', updatedAt: '2025-02-23T16:05:00Z' },
  { id: 'e-040', matchId: 'm-011', leagueId: 'optimus-league', teamId: 'team-lions', playerId: 'p-020', secondaryPlayerId: 'p-021', eventType: 'Goal', minute: 89, createdByUserId: 'user-004', createdAt: '2025-02-23T16:34:00Z', updatedAt: '2025-02-23T16:34:00Z' },

  // m-012: Spartans 1-0 Rangers
  { id: 'e-041', matchId: 'm-012', leagueId: 'optimus-league', teamId: 'team-spartans', playerId: 'p-027', secondaryPlayerId: 'p-026', eventType: 'Goal', minute: 52, createdByUserId: 'user-005', createdAt: '2025-02-23T17:57:00Z', updatedAt: '2025-02-23T17:57:00Z' },
  { id: 'e-042', matchId: 'm-012', leagueId: 'optimus-league', teamId: 'team-rangers', playerId: 'p-034', eventType: 'YellowCard', minute: 66, createdByUserId: 'user-005', createdAt: '2025-02-23T18:11:00Z', updatedAt: '2025-02-23T18:11:00Z' },

  // m-013: Eagles 0-1 United
  { id: 'e-043', matchId: 'm-013', leagueId: 'optimus-league', teamId: 'team-united', playerId: 'p-039', eventType: 'Goal', minute: 77, isPenalty: true, createdByUserId: 'user-003', createdAt: '2025-03-01T16:22:00Z', updatedAt: '2025-03-01T16:22:00Z' },
  { id: 'e-044', matchId: 'm-013', leagueId: 'optimus-league', teamId: 'team-eagles', playerId: 'p-015', eventType: 'YellowCard', minute: 45, createdByUserId: 'user-003', createdAt: '2025-03-01T15:50:00Z', updatedAt: '2025-03-01T15:50:00Z' },

  // m-014: Warriors 2-1 Lions
  { id: 'e-045', matchId: 'm-014', leagueId: 'optimus-league', teamId: 'team-warriors', playerId: 'p-010', secondaryPlayerId: 'p-009', eventType: 'Goal', minute: 25, createdByUserId: 'user-002', createdAt: '2025-03-01T17:30:00Z', updatedAt: '2025-03-01T17:30:00Z' },
  { id: 'e-046', matchId: 'm-014', leagueId: 'optimus-league', teamId: 'team-lions', playerId: 'p-021', eventType: 'Goal', minute: 58, createdByUserId: 'user-002', createdAt: '2025-03-01T18:03:00Z', updatedAt: '2025-03-01T18:03:00Z' },
  { id: 'e-047', matchId: 'm-014', leagueId: 'optimus-league', teamId: 'team-warriors', playerId: 'p-011', eventType: 'Goal', minute: 85, createdByUserId: 'user-002', createdAt: '2025-03-01T18:30:00Z', updatedAt: '2025-03-01T18:30:00Z' },

  // m-015: Phoenix 4-1 Spartans
  { id: 'e-048', matchId: 'm-015', leagueId: 'optimus-league', teamId: 'team-phoenix', playerId: 'p-004', secondaryPlayerId: 'p-003', eventType: 'Goal', minute: 7, createdByUserId: 'user-001', createdAt: '2025-03-02T15:12:00Z', updatedAt: '2025-03-02T15:12:00Z' },
  { id: 'e-049', matchId: 'm-015', leagueId: 'optimus-league', teamId: 'team-phoenix', playerId: 'p-005', eventType: 'Goal', minute: 29, createdByUserId: 'user-001', createdAt: '2025-03-02T15:34:00Z', updatedAt: '2025-03-02T15:34:00Z' },
  { id: 'e-050', matchId: 'm-015', leagueId: 'optimus-league', teamId: 'team-spartans', playerId: 'p-029', secondaryPlayerId: 'p-026', eventType: 'Goal', minute: 44, createdByUserId: 'user-001', createdAt: '2025-03-02T15:49:00Z', updatedAt: '2025-03-02T15:49:00Z' },
  { id: 'e-051', matchId: 'm-015', leagueId: 'optimus-league', teamId: 'team-phoenix', playerId: 'p-004', eventType: 'Goal', minute: 61, createdByUserId: 'user-001', createdAt: '2025-03-02T16:06:00Z', updatedAt: '2025-03-02T16:06:00Z' },
  { id: 'e-052', matchId: 'm-015', leagueId: 'optimus-league', teamId: 'team-phoenix', playerId: 'p-006', secondaryPlayerId: 'p-005', eventType: 'Goal', minute: 90, createdByUserId: 'user-001', createdAt: '2025-03-02T16:35:00Z', updatedAt: '2025-03-02T16:35:00Z' },
  { id: 'e-053', matchId: 'm-015', leagueId: 'optimus-league', teamId: 'team-spartans', playerId: 'p-030', eventType: 'YellowCard', minute: 55, createdByUserId: 'user-001', createdAt: '2025-03-02T16:00:00Z', updatedAt: '2025-03-02T16:00:00Z' },
]

// ─── Standings (computed from match results) ──────────────────────────────────
// Phoenix:  W4 D0 L0 - 12pts  GF:12 GA:4
// United:   W4 D0 L0 - 12pts  GF:8  GA:2
// Lions:    W2 D2 L1 - 8pts   GF:10 GA:8
// Eagles:   W2 D1 L2 - 7pts   GF:7  GA:7
// Warriors: W2 D0 L3 - 6pts   GF:6  GA:9
// Spartans: W1 D1 L3 - 4pts   GF:6  GA:11
// Rangers:  W0 D2 L2 - 2pts   GF:4  GA:7  (only 4 games)
// Falcons:  W0 D1 L3 - 1pt    GF:4  GA:9

export const mockStandings: LeagueStanding[] = [
  { id: 's-001', leagueId: 'optimus-league', teamId: 'team-phoenix', played: 4, won: 4, drawn: 0, lost: 0, goalsFor: 12, goalsAgainst: 4, goalDifference: 8, points: 12, form: ['W', 'W', 'W', 'W'], lastUpdatedAt: '2025-03-02T17:00:00Z' },
  { id: 's-002', leagueId: 'optimus-league', teamId: 'team-united', played: 4, won: 4, drawn: 0, lost: 0, goalsFor: 8, goalsAgainst: 2, goalDifference: 6, points: 12, form: ['W', 'W', 'W', 'W'], lastUpdatedAt: '2025-03-01T17:00:00Z' },
  { id: 's-003', leagueId: 'optimus-league', teamId: 'team-lions', played: 4, won: 2, drawn: 2, lost: 0, goalsFor: 9, goalsAgainst: 5, goalDifference: 4, points: 8, form: ['D', 'W', 'W', 'D'], lastUpdatedAt: '2025-03-01T19:00:00Z' },
  { id: 's-004', leagueId: 'optimus-league', teamId: 'team-eagles', played: 4, won: 2, drawn: 1, lost: 1, goalsFor: 6, goalsAgainst: 5, goalDifference: 1, points: 7, form: ['D', 'W', 'W', 'L'], lastUpdatedAt: '2025-03-01T17:00:00Z' },
  { id: 's-005', leagueId: 'optimus-league', teamId: 'team-warriors', played: 4, won: 1, drawn: 0, lost: 3, goalsFor: 5, goalsAgainst: 9, goalDifference: -4, points: 3, form: ['L', 'L', 'W', 'L'], lastUpdatedAt: '2025-03-01T19:00:00Z' },
  { id: 's-006', leagueId: 'optimus-league', teamId: 'team-spartans', played: 4, won: 1, drawn: 1, lost: 2, goalsFor: 6, goalsAgainst: 8, goalDifference: -2, points: 4, form: ['D', 'L', 'L', 'W'], lastUpdatedAt: '2025-02-23T19:00:00Z' },
  { id: 's-007', leagueId: 'optimus-league', teamId: 'team-rangers', played: 3, won: 0, drawn: 1, lost: 2, goalsFor: 4, goalsAgainst: 7, goalDifference: -3, points: 1, form: ['D', 'L', 'L'], lastUpdatedAt: '2025-02-23T19:00:00Z' },
  { id: 's-008', leagueId: 'optimus-league', teamId: 'team-falcons', played: 3, won: 0, drawn: 1, lost: 2, goalsFor: 4, goalsAgainst: 7, goalDifference: -3, points: 1, form: ['L', 'D', 'L'], lastUpdatedAt: '2025-02-23T17:00:00Z' },
]

// ─── Player Stats (computed from events) ─────────────────────────────────────

export const mockPlayerStats: PlayerStats[] = [
  // Phoenix
  { id: 'ps-001', leagueId: 'optimus-league', teamId: 'team-phoenix', playerId: 'p-004', goals: 5, assists: 0, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-02T17:00:00Z' },
  { id: 'ps-002', leagueId: 'optimus-league', teamId: 'team-phoenix', playerId: 'p-005', goals: 3, assists: 0, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-02T17:00:00Z' },
  { id: 'ps-003', leagueId: 'optimus-league', teamId: 'team-phoenix', playerId: 'p-003', goals: 1, assists: 4, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-02T17:00:00Z' },
  { id: 'ps-004', leagueId: 'optimus-league', teamId: 'team-phoenix', playerId: 'p-006', goals: 1, assists: 1, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-02T17:00:00Z' },
  { id: 'ps-005', leagueId: 'optimus-league', teamId: 'team-phoenix', playerId: 'p-001', goals: 0, assists: 0, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-02T17:00:00Z' },
  { id: 'ps-006', leagueId: 'optimus-league', teamId: 'team-phoenix', playerId: 'p-002', goals: 0, assists: 0, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-02T17:00:00Z' },

  // Warriors
  { id: 'ps-007', leagueId: 'optimus-league', teamId: 'team-warriors', playerId: 'p-010', goals: 2, assists: 0, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T19:00:00Z' },
  { id: 'ps-008', leagueId: 'optimus-league', teamId: 'team-warriors', playerId: 'p-011', goals: 1, assists: 0, yellowCards: 1, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T19:00:00Z' },
  { id: 'ps-009', leagueId: 'optimus-league', teamId: 'team-warriors', playerId: 'p-009', goals: 0, assists: 2, yellowCards: 1, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T19:00:00Z' },
  { id: 'ps-010', leagueId: 'optimus-league', teamId: 'team-warriors', playerId: 'p-008', goals: 0, assists: 0, yellowCards: 1, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T19:00:00Z' },
  { id: 'ps-011', leagueId: 'optimus-league', teamId: 'team-warriors', playerId: 'p-012', goals: 0, assists: 0, yellowCards: 0, redCards: 1, appearances: 4, lastUpdatedAt: '2025-03-01T19:00:00Z' },
  { id: 'ps-012', leagueId: 'optimus-league', teamId: 'team-warriors', playerId: 'p-007', goals: 0, assists: 0, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T19:00:00Z' },

  // Eagles
  { id: 'ps-013', leagueId: 'optimus-league', teamId: 'team-eagles', playerId: 'p-015', goals: 3, assists: 0, yellowCards: 1, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T17:00:00Z' },
  { id: 'ps-014', leagueId: 'optimus-league', teamId: 'team-eagles', playerId: 'p-017', goals: 1, assists: 0, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T17:00:00Z' },
  { id: 'ps-015', leagueId: 'optimus-league', teamId: 'team-eagles', playerId: 'p-014', goals: 0, assists: 2, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T17:00:00Z' },
  { id: 'ps-016', leagueId: 'optimus-league', teamId: 'team-eagles', playerId: 'p-016', goals: 0, assists: 0, yellowCards: 1, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T17:00:00Z' },
  { id: 'ps-017', leagueId: 'optimus-league', teamId: 'team-eagles', playerId: 'p-018', goals: 0, assists: 0, yellowCards: 1, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T17:00:00Z' },
  { id: 'ps-018', leagueId: 'optimus-league', teamId: 'team-eagles', playerId: 'p-013', goals: 0, assists: 0, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T17:00:00Z' },

  // Lions
  { id: 'ps-019', leagueId: 'optimus-league', teamId: 'team-lions', playerId: 'p-021', goals: 5, assists: 0, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T19:00:00Z' },
  { id: 'ps-020', leagueId: 'optimus-league', teamId: 'team-lions', playerId: 'p-020', goals: 2, assists: 1, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T19:00:00Z' },
  { id: 'ps-021', leagueId: 'optimus-league', teamId: 'team-lions', playerId: 'p-023', goals: 0, assists: 1, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T19:00:00Z' },
  { id: 'ps-022', leagueId: 'optimus-league', teamId: 'team-lions', playerId: 'p-022', goals: 0, assists: 0, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T19:00:00Z' },
  { id: 'ps-023', leagueId: 'optimus-league', teamId: 'team-lions', playerId: 'p-024', goals: 0, assists: 0, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T19:00:00Z' },
  { id: 'ps-024', leagueId: 'optimus-league', teamId: 'team-lions', playerId: 'p-019', goals: 0, assists: 0, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T19:00:00Z' },

  // Spartans
  { id: 'ps-025', leagueId: 'optimus-league', teamId: 'team-spartans', playerId: 'p-027', goals: 3, assists: 0, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-02-23T19:00:00Z' },
  { id: 'ps-026', leagueId: 'optimus-league', teamId: 'team-spartans', playerId: 'p-026', goals: 1, assists: 1, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-02-23T19:00:00Z' },
  { id: 'ps-027', leagueId: 'optimus-league', teamId: 'team-spartans', playerId: 'p-029', goals: 1, assists: 1, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-02-23T19:00:00Z' },
  { id: 'ps-028', leagueId: 'optimus-league', teamId: 'team-spartans', playerId: 'p-030', goals: 0, assists: 0, yellowCards: 1, redCards: 0, appearances: 4, lastUpdatedAt: '2025-02-23T19:00:00Z' },
  { id: 'ps-029', leagueId: 'optimus-league', teamId: 'team-spartans', playerId: 'p-028', goals: 0, assists: 0, yellowCards: 1, redCards: 0, appearances: 4, lastUpdatedAt: '2025-02-23T19:00:00Z' },
  { id: 'ps-030', leagueId: 'optimus-league', teamId: 'team-spartans', playerId: 'p-025', goals: 0, assists: 0, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-02-23T19:00:00Z' },

  // Rangers
  { id: 'ps-031', leagueId: 'optimus-league', teamId: 'team-rangers', playerId: 'p-033', goals: 2, assists: 0, yellowCards: 0, redCards: 0, appearances: 3, lastUpdatedAt: '2025-02-23T19:00:00Z' },
  { id: 'ps-032', leagueId: 'optimus-league', teamId: 'team-rangers', playerId: 'p-035', goals: 1, assists: 1, yellowCards: 0, redCards: 0, appearances: 3, lastUpdatedAt: '2025-02-23T19:00:00Z' },
  { id: 'ps-033', leagueId: 'optimus-league', teamId: 'team-rangers', playerId: 'p-032', goals: 0, assists: 2, yellowCards: 0, redCards: 0, appearances: 3, lastUpdatedAt: '2025-02-23T19:00:00Z' },
  { id: 'ps-034', leagueId: 'optimus-league', teamId: 'team-rangers', playerId: 'p-034', goals: 0, assists: 0, yellowCards: 1, redCards: 0, appearances: 3, lastUpdatedAt: '2025-02-23T19:00:00Z' },
  { id: 'ps-035', leagueId: 'optimus-league', teamId: 'team-rangers', playerId: 'p-031', goals: 0, assists: 0, yellowCards: 0, redCards: 0, appearances: 3, lastUpdatedAt: '2025-02-23T19:00:00Z' },
  { id: 'ps-036', leagueId: 'optimus-league', teamId: 'team-rangers', playerId: 'p-036', goals: 0, assists: 0, yellowCards: 0, redCards: 0, appearances: 3, lastUpdatedAt: '2025-02-23T19:00:00Z' },

  // United
  { id: 'ps-037', leagueId: 'optimus-league', teamId: 'team-united', playerId: 'p-039', goals: 5, assists: 0, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T17:00:00Z' },
  { id: 'ps-038', leagueId: 'optimus-league', teamId: 'team-united', playerId: 'p-041', goals: 2, assists: 0, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T17:00:00Z' },
  { id: 'ps-039', leagueId: 'optimus-league', teamId: 'team-united', playerId: 'p-038', goals: 1, assists: 2, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T17:00:00Z' },
  { id: 'ps-040', leagueId: 'optimus-league', teamId: 'team-united', playerId: 'p-042', goals: 0, assists: 1, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T17:00:00Z' },
  { id: 'ps-041', leagueId: 'optimus-league', teamId: 'team-united', playerId: 'p-040', goals: 0, assists: 0, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T17:00:00Z' },
  { id: 'ps-042', leagueId: 'optimus-league', teamId: 'team-united', playerId: 'p-037', goals: 0, assists: 0, yellowCards: 0, redCards: 0, appearances: 4, lastUpdatedAt: '2025-03-01T17:00:00Z' },

  // Falcons
  { id: 'ps-043', leagueId: 'optimus-league', teamId: 'team-falcons', playerId: 'p-045', goals: 2, assists: 0, yellowCards: 0, redCards: 0, appearances: 3, lastUpdatedAt: '2025-02-23T17:00:00Z' },
  { id: 'ps-044', leagueId: 'optimus-league', teamId: 'team-falcons', playerId: 'p-047', goals: 1, assists: 0, yellowCards: 0, redCards: 0, appearances: 3, lastUpdatedAt: '2025-02-23T17:00:00Z' },
  { id: 'ps-045', leagueId: 'optimus-league', teamId: 'team-falcons', playerId: 'p-044', goals: 0, assists: 1, yellowCards: 0, redCards: 0, appearances: 3, lastUpdatedAt: '2025-02-23T17:00:00Z' },
  { id: 'ps-046', leagueId: 'optimus-league', teamId: 'team-falcons', playerId: 'p-046', goals: 0, assists: 0, yellowCards: 1, redCards: 0, appearances: 3, lastUpdatedAt: '2025-02-23T17:00:00Z' },
  { id: 'ps-047', leagueId: 'optimus-league', teamId: 'team-falcons', playerId: 'p-043', goals: 0, assists: 0, yellowCards: 0, redCards: 0, appearances: 3, lastUpdatedAt: '2025-02-23T17:00:00Z' },
  { id: 'ps-048', leagueId: 'optimus-league', teamId: 'team-falcons', playerId: 'p-048', goals: 0, assists: 0, yellowCards: 0, redCards: 0, appearances: 3, lastUpdatedAt: '2025-02-23T17:00:00Z' },
]

// ─── Helper Functions ─────────────────────────────────────────────────────────

export function getLeague(): League {
  return mockLeague
}

export function getTeams(): Team[] {
  return mockTeams
}

export function getTeam(teamId: string): Team | undefined {
  return mockTeams.find(t => t.id === teamId)
}

export function getStandings(): LeagueStanding[] {
  return [...mockStandings].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points
    if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference
    if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor
    const teamA = getTeam(a.teamId)
    const teamB = getTeam(b.teamId)
    return (teamA?.name ?? '').localeCompare(teamB?.name ?? '')
  })
}

export function getMatches(leagueId = 'optimus-league'): Match[] {
  return mockMatches.filter(m => m.leagueId === leagueId)
}

export function getMatch(matchId: string): Match | undefined {
  return mockMatches.find(m => m.id === matchId)
}

export function getMatchEvents(matchId: string): MatchEvent[] {
  return mockMatchEvents.filter(e => e.matchId === matchId).sort((a, b) => a.minute - b.minute)
}

export function getTeamPlayers(teamId: string): Player[] {
  return mockPlayers.filter(p => p.teamId === teamId)
}

export function getPlayer(playerId: string): Player | undefined {
  return mockPlayers.find(p => p.id === playerId)
}

export function getPlayerStats(leagueId = 'optimus-league'): PlayerStats[] {
  return mockPlayerStats.filter(s => s.leagueId === leagueId)
}

export function getPlayerStat(playerId: string): PlayerStats | undefined {
  return mockPlayerStats.find(s => s.playerId === playerId)
}

export function getTopScorers(limit = 10): Array<{ player: Player; team: Team; goals: number; assists: number }> {
  return mockPlayerStats
    .filter(s => s.goals > 0)
    .sort((a, b) => b.goals - a.goals || b.assists - a.assists)
    .slice(0, limit)
    .map(s => ({
      player: mockPlayers.find(p => p.id === s.playerId)!,
      team: mockTeams.find(t => t.id === s.teamId)!,
      goals: s.goals,
      assists: s.assists,
    }))
    .filter(s => s.player && s.team)
}

export function getRecentResults(count = 5): Match[] {
  return mockMatches
    .filter(m => m.status === 'Completed')
    .sort((a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime())
    .slice(0, count)
}

export function getUpcomingFixtures(count = 5): Match[] {
  return mockMatches
    .filter(m => m.status === 'Scheduled')
    .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime())
    .slice(0, count)
}

export function getTeamMatches(teamId: string): Match[] {
  return mockMatches.filter(m => m.homeTeamId === teamId || m.awayTeamId === teamId)
}
