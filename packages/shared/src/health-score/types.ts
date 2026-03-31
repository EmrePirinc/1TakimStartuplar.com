export interface HealthScoreInput {
  // Profil Tamlığı (max 20)
  hasName: boolean;
  hasTagline: boolean;
  hasDescriptionTr: boolean;
  hasDescriptionEn: boolean;
  hasLogo: boolean;
  hasCoverImage: boolean;
  screenshotCount: number;
  hasProblemSolution: boolean;
  hasCategory: boolean;
  hasWebsite: boolean;
  hasTechStack: boolean;
  hasContact: boolean;

  // Ekip Gücü (max 15)
  teamSize: number;
  completedProfiles: number;
  isMultiDisciplinary: boolean;
  hasLongTermMember: boolean;

  // Proje İlerlemesi (max 25)
  stage: "IDEA" | "VALIDATION" | "MVP" | "GROWTH" | "SCALE";
  totalMilestones: number;
  completedMilestones: number;
  hasVideo: boolean;
  hasPitchDeck: boolean;
  hasTractionMetrics: boolean;

  // SDG Uyumu (max 15)
  sdgCount: number;
  hasImpactDescription: boolean;
  hasImpactMetrics: boolean;

  // Fonlama (max 15)
  legalStatus: "NONE" | "INCUBATOR" | "TECHNOPARK" | "COMPANY";
  fundingStatus: "NONE" | "SEEKING" | "GRANT" | "INVESTED";
  hasRevenue: boolean;
  hasFundingDetails: boolean;

  // Platform Katılımı (max 10)
  lastUpdateDays: number;
  eventParticipation: number;
  hasMentorMeeting: boolean;
  hasCommunityInteraction: boolean;
}

export interface HealthScoreResult {
  total: number;
  tier: "NONE" | "BRONZE" | "SILVER" | "GOLD";
  categories: {
    profile: number;
    team: number;
    progress: number;
    sdg: number;
    funding: number;
    engagement: number;
  };
}
