// server/validation/successStorySchema.js
const { z } = require("zod");

const successStorySchema = z.object({
  name: z.string().min(1, "Name is required"),
  message: z.string().min(1, "Message is required"),
  photo: z.string().url().optional(),
  date: z.date().default(() => new Date()),
});

module.exports = { successStorySchema };
