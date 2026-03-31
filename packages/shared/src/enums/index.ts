export const UserRole = {
  STUDENT: "STUDENT",
  MENTOR: "MENTOR",
  ADMIN: "ADMIN",
  SUPER_ADMIN: "SUPER_ADMIN",
  JURY: "JURY",
  SPONSOR: "SPONSOR",
} as const;
export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const StartupStatus = {
  DRAFT: "DRAFT",
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
  ARCHIVED: "ARCHIVED",
} as const;
export type StartupStatus = (typeof StartupStatus)[keyof typeof StartupStatus];

export const StartupStage = {
  IDEA: "IDEA",
  VALIDATION: "VALIDATION",
  MVP: "MVP",
  GROWTH: "GROWTH",
  SCALE: "SCALE",
} as const;
export type StartupStage = (typeof StartupStage)[keyof typeof StartupStage];

export const HealthTier = {
  NONE: "NONE",
  BRONZE: "BRONZE",
  SILVER: "SILVER",
  GOLD: "GOLD",
} as const;
export type HealthTier = (typeof HealthTier)[keyof typeof HealthTier];

export const EventType = {
  WORKSHOP: "WORKSHOP",
  DEMO_DAY: "DEMO_DAY",
  MEETUP: "MEETUP",
  WEBINAR: "WEBINAR",
  HACKATHON: "HACKATHON",
} as const;
export type EventType = (typeof EventType)[keyof typeof EventType];

export const ApplicationStatus = {
  NEW: "NEW",
  REVIEWING: "REVIEWING",
  ACCEPTED: "ACCEPTED",
  REJECTED: "REJECTED",
} as const;
export type ApplicationStatus = (typeof ApplicationStatus)[keyof typeof ApplicationStatus];

export const SponsorTier = {
  BRONZE: "BRONZE",
  SILVER: "SILVER",
  GOLD: "GOLD",
  PLATINUM: "PLATINUM",
} as const;
export type SponsorTier = (typeof SponsorTier)[keyof typeof SponsorTier];
