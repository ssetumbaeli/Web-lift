import { COOKIE_NAME } from "@shared/const";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { createReview, createSite, listReviews, listSites, trackSiteVisit } from "./webliftDb";

const publicWebsiteUrl = z.string().url().max(2048).refine(value => {
  try { const parsed = new URL(value); return (parsed.protocol === "https:" || parsed.protocol === "http:") && !parsed.username && !parsed.password; } catch { return false; }
}, "Use a public HTTP or HTTPS website URL");

const reviewInput = z.object({
  siteId: z.number().int().positive(),
  reviewerName: z.string().trim().min(2).max(120),
  usability: z.number().int().min(1).max(5),
  design: z.number().int().min(1).max(5),
  content: z.number().int().min(1).max(5),
  overall: z.number().int().min(1).max(5),
  comment: z.string().trim().min(12).max(2000),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  websites: router({
    list: publicProcedure.query(() => listSites()),
    reviews: publicProcedure.input(z.object({ siteId: z.number().int().positive().optional() }).optional()).query(({ input }) => listReviews(input?.siteId)),
    submit: publicProcedure.input(z.object({
      ownerName: z.string().trim().min(2).max(120),
      websiteName: z.string().trim().min(2).max(160),
      url: publicWebsiteUrl,
      category: z.string().trim().min(2).max(80),
      description: z.string().trim().min(20).max(2000),
    })).mutation(({ input }) => createSite(input)),
    review: publicProcedure.input(reviewInput).mutation(({ input }) => createReview(input)),
    visit: publicProcedure.input(z.object({ siteId: z.number().int().positive() })).mutation(({ input }) => trackSiteVisit(input.siteId)),
  }),
});

export type AppRouter = typeof appRouter;
