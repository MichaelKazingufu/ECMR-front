import { z } from "zod";

export const NEED_TYPES = ["emergency", "equipment", "relaunch", "protection", "training"] as const;
export const CHANNELS = ["signal", "email", "phone", "whatsapp"] as const;

export const aidSchema = z.object({
  needType: z.enum(NEED_TYPES),
  province: z.string().trim().min(2).max(80),
  description: z.string().trim().min(20).max(4000),
  contactChannel: z.enum(CHANNELS),
  contactValue: z.string().trim().min(3).max(120),
  name: z.string().trim().max(120).optional(),
  // Champ piège anti-robots : doit rester vide
  website: z.string().max(0).optional(),
});

export type AidInput = z.infer<typeof aidSchema>;
