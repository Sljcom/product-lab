export interface Club {
  id: string
  name: string
  description: string | null
  inviteCode: string
  ownerId: string
  memberCount: number
  isPro: boolean
  createdAt: string
}

export interface ClubMemberRank {
  userId: string
  username: string
  wpmWeekly: number
  racesThisWeek: number
  rank: number
}
