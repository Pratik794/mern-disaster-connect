// server/validation/missingPersonSchema.js
const { z } = require("zod");

const missingPersonSchema = z.object({
  name: z.string().min(1, "Name is required"),
  age: z.number().int().nonnegative().optional(),
  gender: z.string().optional(),
  lastLocation: z.string().min(1, "Last location is required"),
  lastSeen: z.coerce.date({ required_error: "Last seen date is required" }),
  photo: z.string().url().optional(),
  description: z.string().optional(),
  contactPhone: z.string().optional(),
  contactEmail: z.string().email().optional(),
  disasterType: z.string().min(1, "Disaster type is required"),
  status: z.string().default("active"),
  createdAt: z.date().default(() => new Date()),
  updatedAt: z.date().default(() => new Date()),
});

module.exports = { missingPersonSchema };
