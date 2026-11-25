import { pgTable, text, serial, timestamp, uuid, jsonb, integer, index } from "drizzle-orm/pg-core";
import type { StoredLead, LeadPageOrigin } from "./leads";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// We'll define a simple schema for contact inquiries just in case they need to be stored
// Although the primary CTA is WhatsApp, having a contact form fallback is often useful.
export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  service: text("service"),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertInquirySchema = createInsertSchema(inquiries).omit({ 
  id: true, 
  createdAt: true 
});

export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = z.infer<typeof insertInquirySchema>;

export type CreateInquiryRequest = InsertInquiry;
export type InquiryResponse = Inquiry;

// Separate from legacy inquiries: no existing records are replaced or imported.
export const leads = pgTable("leads", {
  id: uuid("id").primaryKey(),
  pageOrigin: text("page_origin").$type<LeadPageOrigin>().notNull().default("home"),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "string" }).notNull(),
  source: text("source").notNull(),
  status: text("status").notNull(),
  contact: jsonb("contact").$type<StoredLead["contact"]>().notNull(),
  interest: text("interest").notNull(),
  observations: text("observations").notNull(),
  attribution: jsonb("attribution").$type<StoredLead["attribution"]>().notNull(),
  integration: jsonb("integration").$type<StoredLead["integration"]>().notNull(),
});

// Only opaque HMAC keys and short-lived counters; never contact details or IPs.
export const leadRateLimits = pgTable("lead_rate_limits", {
  key: text("key").primaryKey(),
  hits: integer("hits").notNull(),
  resetsAt: timestamp("resets_at", { withTimezone: true }).notNull(),
}, (table) => [index("lead_rate_limits_expiry_idx").on(table.resetsAt)]);
