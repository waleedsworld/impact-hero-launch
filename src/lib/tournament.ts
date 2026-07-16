// Central source of truth for tournament facts.
// Update these once and the whole site (hero, countdown, details, schema) stays in sync.

export const TOURNAMENT = {
  name: "DC34 Invitational",
  tagline: "Premier Fastpitch Tournament • Elite Competition",
  hashtag: "#BeTheHunter",
  // First pitch — used for the live countdown. ISO 8601, local-ish.
  startDate: "2026-09-18T09:00:00",
  datesLabel: "September 18-20, 2026",
  location: "Elite Sports Complex",
  divisions: "10U - 18U",
  entryFee: "$595 per team",
  earlyBirdDeadline: "July 31st",
  email: "info@dc34invitational.com",
  phone: "(555) 034-3434",
} as const;

export type TournamentInfo = typeof TOURNAMENT;
