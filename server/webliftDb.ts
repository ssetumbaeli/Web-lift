import { desc, eq, sql } from "drizzle-orm";
import { getDb } from "./db";
import { siteListings, siteReviews } from "../drizzle/schema";

export async function listSites() {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  return db.select().from(siteListings).orderBy(desc(siteListings.createdAt)).limit(100);
}

export async function createSite(input: {
  ownerName: string; websiteName: string; url: string; category: string; description: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.insert(siteListings).values(input);
  const rows = await db.select().from(siteListings).orderBy(desc(siteListings.id)).limit(1);
  return rows[0];
}

export async function listReviews(siteId?: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  return siteId
    ? db.select().from(siteReviews).where(eq(siteReviews.siteId, siteId)).orderBy(desc(siteReviews.createdAt)).limit(100)
    : db.select().from(siteReviews).orderBy(desc(siteReviews.createdAt)).limit(100);
}

export async function createReview(input: {
  siteId: number; reviewerName: string; usability: number; design: number; content: number; overall: number; comment: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const site = await db.select({ id: siteListings.id }).from(siteListings).where(eq(siteListings.id, input.siteId)).limit(1);
  if (!site.length) throw new Error("Website not found");
  await db.insert(siteReviews).values(input);
  const rows = await db.select().from(siteReviews).orderBy(desc(siteReviews.id)).limit(1);
  return rows[0];
}

export async function trackSiteVisit(siteId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.update(siteListings).set({ visits: sql`${siteListings.visits} + 1` }).where(eq(siteListings.id, siteId));
  const rows = await db.select({ id: siteListings.id }).from(siteListings).where(eq(siteListings.id, siteId)).limit(1);
  return { tracked: rows.length > 0 };
}
