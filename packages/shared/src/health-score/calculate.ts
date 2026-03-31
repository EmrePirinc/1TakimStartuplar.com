import type { HealthScoreInput, HealthScoreResult } from "./types";

function clamp(value: number, max: number): number {
  return Math.min(Math.max(0, value), max);
}

function calculateProfile(input: HealthScoreInput): number {
  let score = 0;
  if (input.hasName && input.hasTagline) score += 3;
  if (input.hasDescriptionTr) score += 2;
  if (input.hasDescriptionEn) score += 2;
  if (input.hasLogo) score += 2;
  if (input.hasCoverImage) score += 1;
  if (input.screenshotCount >= 2) score += 2;
  if (input.hasProblemSolution) score += 3;
  if (input.hasCategory) score += 1;
  if (input.hasWebsite) score += 1;
  if (input.hasTechStack) score += 1;
  if (input.hasContact) score += 2;
  return clamp(score, 20);
}

function calculateTeam(input: HealthScoreInput): number {
  let score = 0;
  score += clamp(input.teamSize, 5);
  score += clamp(input.completedProfiles, 4);
  if (input.isMultiDisciplinary) score += 3;
  if (input.hasLongTermMember) score += 3;
  return clamp(score, 15);
}

function calculateProgress(input: HealthScoreInput): number {
  let score = 0;
  const stageScores = { IDEA: 2, VALIDATION: 4, MVP: 6, GROWTH: 8, SCALE: 10 };
  score += stageScores[input.stage];

  if (input.totalMilestones > 0) {
    score += Math.round((input.completedMilestones / input.totalMilestones) * 8);
  }

  if (input.hasVideo) score += 3;
  if (input.hasPitchDeck) score += 2;
  if (input.hasTractionMetrics) score += 2;
  return clamp(score, 25);
}

function calculateSDG(input: HealthScoreInput): number {
  let score = 0;
  if (input.sdgCount >= 3) score += 5;
  else if (input.sdgCount >= 2) score += 4;
  else if (input.sdgCount >= 1) score += 3;

  if (input.hasImpactDescription) score += 5;
  if (input.hasImpactMetrics) score += 5;
  return clamp(score, 15);
}

function calculateFunding(input: HealthScoreInput): number {
  let score = 0;
  const legalScores = { NONE: 0, INCUBATOR: 2, TECHNOPARK: 3, COMPANY: 4 };
  const fundingScores = { NONE: 0, SEEKING: 1, GRANT: 3, INVESTED: 5 };
  score += legalScores[input.legalStatus];
  score += fundingScores[input.fundingStatus];
  if (input.hasRevenue) score += 3;
  if (input.hasFundingDetails) score += 3;
  return clamp(score, 15);
}

function calculateEngagement(input: HealthScoreInput): number {
  let score = 0;
  if (input.lastUpdateDays <= 7) score += 3;
  else if (input.lastUpdateDays <= 30) score += 2;
  else if (input.lastUpdateDays <= 90) score += 1;

  score += clamp(input.eventParticipation, 3);
  if (input.hasMentorMeeting) score += 2;
  if (input.hasCommunityInteraction) score += 2;
  return clamp(score, 10);
}

function determineTier(total: number): "NONE" | "BRONZE" | "SILVER" | "GOLD" {
  if (total >= 80) return "GOLD";
  if (total >= 55) return "SILVER";
  if (total >= 30) return "BRONZE";
  return "NONE";
}

export function calculateHealthScore(input: HealthScoreInput): HealthScoreResult {
  const categories = {
    profile: calculateProfile(input),
    team: calculateTeam(input),
    progress: calculateProgress(input),
    sdg: calculateSDG(input),
    funding: calculateFunding(input),
    engagement: calculateEngagement(input),
  };

  const total = Object.values(categories).reduce((sum, v) => sum + v, 0);

  return {
    total: clamp(total, 100),
    tier: determineTier(total),
    categories,
  };
}
