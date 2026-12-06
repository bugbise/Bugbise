import {
  index,
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export const leads = mysqlTable(
  "leads",
  {
    id: int("id").autoincrement().primaryKey(),
    name: varchar("name", { length: 160 }).notNull(),
    company: varchar("company", { length: 180 }),
    email: varchar("email", { length: 320 }).notNull(),
    phone: varchar("phone", { length: 60 }),
    interestedIn: varchar("interestedIn", { length: 120 }).notNull(),
    budget: varchar("budget", { length: 80 }),
    message: text("message").notNull(),
    attachmentUrl: text("attachmentUrl"),
    mode: mysqlEnum("mode", ["growth", "innovation"])
      .default("growth")
      .notNull(),
    status: mysqlEnum("status", [
      "NEW",
      "CONTACTED",
      "QUALIFIED",
      "PROPOSAL",
      "WON",
      "LOST",
    ])
      .default("NEW")
      .notNull(),
    source: varchar("source", { length: 80 }).default("website"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  table => ({
    statusIdx: index("leads_status_idx").on(table.status),
    emailIdx: index("leads_email_idx").on(table.email),
  })
);

export const services = mysqlTable("services", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 180 }).notNull(),
  slug: varchar("slug", { length: 180 }).notNull().unique(),
  mode: mysqlEnum("mode", ["growth", "innovation"]).notNull(),
  description: text("description").notNull(),
  items: text("items").notNull(),
  isPublished: int("isPublished").default(1).notNull(),
  sortOrder: int("sortOrder").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const products = mysqlTable("products", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 180 }).notNull(),
  slug: varchar("slug", { length: 180 }).notNull().unique(),
  category: varchar("category", { length: 120 }).notNull(),
  description: text("description").notNull(),
  status: mysqlEnum("status", ["LIVE", "BETA", "COMING SOON"])
    .default("COMING SOON")
    .notNull(),
  coverImage: text("coverImage"),
  productUrl: text("productUrl"),
  caseStudyUrl: text("caseStudyUrl"),
  isFeatured: int("isFeatured").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const projects = mysqlTable("projects", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 180 }).notNull(),
  slug: varchar("slug", { length: 180 }).notNull().unique(),
  client: varchar("client", { length: 180 }).notNull(),
  category: varchar("category", { length: 120 }).notNull(),
  description: text("description").notNull(),
  technologies: text("technologies"),
  results: text("results"),
  gallery: text("gallery"),
  coverImage: text("coverImage"),
  caseStudyUrl: text("caseStudyUrl"),
  isPublished: int("isPublished").default(1).notNull(),
  isFeatured: int("isFeatured").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const testimonials = mysqlTable("testimonials", {
  id: int("id").autoincrement().primaryKey(),
  clientName: varchar("clientName", { length: 160 }).notNull(),
  company: varchar("company", { length: 180 }),
  designation: varchar("designation", { length: 160 }),
  photoUrl: text("photoUrl"),
  testimonial: text("testimonial").notNull(),
  rating: int("rating").default(5).notNull(),
  isPublished: int("isPublished").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const blogPosts = mysqlTable("blog_posts", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 220 }).notNull(),
  slug: varchar("slug", { length: 220 }).notNull().unique(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  coverImage: text("coverImage"),
  author: varchar("author", { length: 160 }).notNull(),
  category: varchar("category", { length: 120 }).notNull(),
  mode: mysqlEnum("mode", ["growth", "innovation"]).notNull(),
  isPublished: int("isPublished").default(0).notNull(),
  publishedAt: timestamp("publishedAt"),
  seoTitle: varchar("seoTitle", { length: 220 }),
  seoDescription: text("seoDescription"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const media = mysqlTable("media", {
  id: int("id").autoincrement().primaryKey(),
  filename: varchar("filename", { length: 220 }).notNull(),
  fileKey: varchar("fileKey", { length: 420 }).notNull(),
  url: text("url").notNull(),
  mimeType: varchar("mimeType", { length: 120 }),
  size: int("size"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const settings = mysqlTable("settings", {
  id: int("id").autoincrement().primaryKey(),
  key: varchar("key", { length: 160 }).notNull().unique(),
  value: text("value"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const auditLogs = mysqlTable("audit_logs", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  action: varchar("action", { length: 120 }).notNull(),
  entity: varchar("entity", { length: 120 }).notNull(),
  entityId: int("entityId"),
  metadata: text("metadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type Lead = typeof leads.$inferSelect;
export type InsertLead = typeof leads.$inferInsert;
