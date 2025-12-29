const { z } = require("zod");

exports.createTicketSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(5),
  priority: z.enum(["low", "medium", "high"]),
  assigned_to: z.string()
});

exports.updateTicketSchema = z.object({
  title: z.string().min(3).optional(),
  description: z.string().min(5).optional(),
  priority: z.enum(["low", "medium", "high"]).optional(),
  status: z.enum(["open", "in progress", "closed"]).optional(),
  assigned_to: z.string().optional()
});
