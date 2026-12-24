import { pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

/** Demandes d'aide. Les données personnelles sont chiffrées (AES-256-GCM) dans payload_enc. */
export const aidRequests = pgTable("aid_requests", {
  id: uuid("id").primaryKey().defaultRandom(),
  tracking: varchar("tracking", { length: 20 }).notNull().unique(),
  needType: varchar("need_type", { length: 20 }).notNull(),
  province: varchar("province", { length: 80 }).notNull(),
  payloadEnc: text("payload_enc").notNull(),
  status: varchar("status", { length: 20 }).notNull().default("received"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Journal d'audit des actions sensibles (sans donnée personnelle). */
export const auditLog = pgTable("audit_log", {
  id: uuid("id").primaryKey().defaultRandom(),
  actor: varchar("actor", { length: 80 }).notNull(),
  action: varchar("action", { length: 80 }).notNull(),
  objectId: varchar("object_id", { length: 80 }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
