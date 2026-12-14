import { z } from "zod";

const safeUrl = z.string().trim().max(2000).refine((value) => !value || /^https:\/\//i.test(value), "Use an HTTPS source URL.");
export const projectInput = z.object({
  title: z.string().trim().min(3).max(180),
  category: z.string().trim().min(2).max(80),
  ward: z.string().trim().max(100).default(""),
  location: z.string().trim().max(180).default(""),
  description: z.string().trim().max(6000).default(""),
  funding_source: z.string().trim().max(180).default(""),
  implementing_agency: z.string().trim().max(180).default(""),
  budget_kes: z.number().nonnegative().max(1_000_000_000_000).nullable().optional(),
  budget_note: z.string().trim().max(500).default(""),
  start_date: z.string().optional().nullable(),
  completion_date: z.string().optional().nullable(),
  status: z.enum(["completed","ongoing","delayed","proposed"]).default("proposed"),
  evidence_url: safeUrl.default(""),
  evidence_label: z.string().trim().max(180).default(""),
  verification_note: z.string().trim().max(1000).default("")
});
export const pageInput = z.object({
  slug: z.string().trim().min(2).max(100).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().trim().min(2).max(180),
  excerpt: z.string().trim().max(500).default(""),
  body: z.string().trim().max(30000).default(""),
  seo_title: z.string().trim().max(180).default(""),
  seo_description: z.string().trim().max(320).default("")
});
