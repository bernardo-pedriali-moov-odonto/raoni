import { db } from "./db";
import { inquiries, leads, type InsertInquiry, type InquiryResponse } from "@shared/schema";
import type { StoredLead } from "@shared/leads";
import { eq } from "drizzle-orm";

export interface LeadStorage {
  createLead(lead: StoredLead): Promise<StoredLead>;
}

export interface IStorage {
  createInquiry(inquiry: InsertInquiry): Promise<InquiryResponse>;
  getInquiries(): Promise<InquiryResponse[]>;
}

export class DatabaseStorage implements IStorage, LeadStorage {
  async createLead(lead: StoredLead): Promise<StoredLead> {
    const [created] = await db.insert(leads).values(lead).returning();
    if (!created) throw new Error("Lead insert did not return a record");
    return created;
  }

  // Internal access only. Never expose contact data through a public GET route.
  async getLead(id: string): Promise<StoredLead | undefined> {
    const [lead] = await db.select().from(leads).where(eq(leads.id, id)).limit(1);
    return lead;
  }

  async createInquiry(inquiry: InsertInquiry): Promise<InquiryResponse> {
    const [created] = await db.insert(inquiries).values(inquiry).returning();
    return created;
  }

  async getInquiries(): Promise<InquiryResponse[]> {
    return await db.select().from(inquiries);
  }
}

export const storage = new DatabaseStorage();
