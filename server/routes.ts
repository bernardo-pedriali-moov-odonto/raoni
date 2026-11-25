import express, { type Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { registerLeadRoutes } from "./leads";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  registerLeadRoutes(app);
  // Leads have their own bounded parser AFTER the abuse guard, so malformed
  // requests are limited too and parser exceptions cannot leak contact data.
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));
  // Simple form submission for contact
  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
