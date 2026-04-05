import { z } from "zod";

export const createStartupSchema = z.object({
  name: z.string().min(2).max(100),
  slug: z
    .string()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/),
  tagline: z.string().max(200).optional(),
  descriptionTr: z.string().max(5000).optional(),
  descriptionEn: z.string().max(5000).optional(),
  websiteUrl: z.string().url().optional().or(z.literal("")),
  videoUrl: z.string().url().optional().or(z.literal("")),
  stage: z.enum(["IDEA", "VALIDATION", "MVP", "GROWTH", "SCALE"]),
  isHiring: z.boolean().default(false),
  categories: z.array(z.string()).max(5).default([]),
});

export const updateStartupSchema = createStartupSchema.partial();

export const contactFormSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  subject: z.string().min(5).max(200),
  message: z.string().min(10).max(5000),
  type: z.enum(["general", "partner", "mentor", "sponsor"]),
});

export const newsletterSchema = z.object({
  email: z.string().email(),
});

export const createEventSchema = z.object({
  title: z.string().min(3).max(200),
  slug: z
    .string()
    .min(2)
    .max(200)
    .regex(/^[a-z0-9-]+$/),
  descriptionTr: z.string().max(5000).optional(),
  descriptionEn: z.string().max(5000).optional(),
  type: z.enum(["WORKSHOP", "DEMO_DAY", "MEETUP", "WEBINAR", "HACKATHON"]),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  location: z.string().max(300).optional(),
  isOnline: z.boolean().default(false),
  capacity: z.number().int().positive().optional(),
});

export const createBlogPostSchema = z.object({
  title: z.string().min(3).max(300),
  slug: z
    .string()
    .min(2)
    .max(300)
    .regex(/^[a-z0-9-]+$/),
  contentTr: z.string().optional(),
  contentEn: z.string().optional(),
  excerpt: z.string().max(500).optional(),
  published: z.boolean().default(false),
});

export type CreateStartupInput = z.infer<typeof createStartupSchema>;
export type UpdateStartupInput = z.infer<typeof updateStartupSchema>;
export type ContactFormInput = z.infer<typeof contactFormSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type CreateEventInput = z.infer<typeof createEventSchema>;
export type CreateBlogPostInput = z.infer<typeof createBlogPostSchema>;

export const updateUserRoleSchema = z.object({
  userId: z.string().min(1),
  role: z.enum(["STUDENT", "MENTOR", "ADMIN", "SUPER_ADMIN", "JURY", "SPONSOR"]),
});

export const updateProfileSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  bio: z.string().max(1000).optional().nullable(),
  department: z.string().max(100).optional().nullable(),
  linkedinUrl: z.string().url().optional().nullable().or(z.literal("")),
  githubUrl: z.string().url().optional().nullable().or(z.literal("")),
  image: z.string().url().optional().nullable(),
});

export type UpdateUserRoleInput = z.infer<typeof updateUserRoleSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
