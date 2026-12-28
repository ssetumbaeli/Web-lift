import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  teamRole: varchar("teamRole", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export const siteListings = mysqlTable("siteListings", {
  id: int("id").autoincrement().primaryKey(),
  ownerName: varchar("ownerName", { length: 120 }).notNull(),
  websiteName: varchar("websiteName", { length: 160 }).notNull(),
  url: varchar("url", { length: 2048 }).notNull(),
  category: varchar("category", { length: 80 }).notNull(),
  description: text("description").notNull(),
  visits: int("visits").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const siteReviews = mysqlTable("siteReviews", {
  id: int("id").autoincrement().primaryKey(),
  siteId: int("siteId").notNull(),
  reviewerName: varchar("reviewerName", { length: 120 }).notNull(),
  usability: int("usability").notNull(),
  design: int("design").notNull(),
  content: int("content").notNull(),
  overall: int("overall").notNull(),
  comment: text("comment").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type SiteListing = typeof siteListings.$inferSelect;
export type SiteReview = typeof siteReviews.$inferSelect;
