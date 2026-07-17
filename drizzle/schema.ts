import {
  int, mysqlEnum, mysqlTable, text, timestamp,
  varchar, float, boolean, tinyint
} from "drizzle-orm/mysql-core";
import { nanoid } from "nanoid";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  /** Free tier: seconds of music generated (limit = 120s = 2 min) */
  freeSecondsUsed: float("freeSecondsUsed").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/** Per-user settings: personal API keys, preferences */
export const userSettings = mysqlTable("userSettings", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  /** Encrypted personal KIE.ai / Suno broker API key */
  sunoApiKey: text("sunoApiKey"),
  /** Optional custom LLM endpoint */
  customLlmKey: text("customLlmKey"),
  customLlmUrl: varchar("customLlmUrl", { length: 512 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserSettings = typeof userSettings.$inferSelect;
export type InsertUserSettings = typeof userSettings.$inferInsert;

export const generations = mysqlTable("generations", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  taskId: varchar("taskId", { length: 128 }),
  title: varchar("title", { length: 120 }),
  prompt: text("prompt"),
  style: varchar("style", { length: 256 }),
  genre: varchar("genre", { length: 64 }),
  mood: varchar("mood", { length: 64 }),
  tempo: varchar("tempo", { length: 32 }),
  lyrics: text("lyrics"),
  /** Suno model used: V4, V4_5, V4_5PLUS, V5, V5_5 */
  model: varchar("model", { length: 32 }).default("V4_5"),
  /** Lyrics language */
  language: varchar("language", { length: 32 }).default("English"),
  status: mysqlEnum("status", ["PENDING", "TEXT_SUCCESS", "FIRST_SUCCESS", "SUCCESS", "FAILED"]).default("PENDING").notNull(),
  audioUrl: text("audioUrl"),
  streamAudioUrl: text("streamAudioUrl"),
  imageUrl: text("imageUrl"),
  duration: float("duration"),
  instrumental: int("instrumental").default(0),
  errorMessage: text("errorMessage"),
  /** Sharing: public = visible to anyone with the link */
  isPublic: tinyint("isPublic").default(0).notNull(),
  /** Unique slug for public share URL */
  shareSlug: varchar("shareSlug", { length: 32 }).unique(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Generation = typeof generations.$inferSelect;
export type InsertGeneration = typeof generations.$inferInsert;

/** Voice clone tasks — tracks KIE.ai voice/prepare jobs */
export const voiceClones = mysqlTable("voiceClones", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  /** KIE.ai task ID returned from /api/v1/voice/prepare */
  taskId: varchar("taskId", { length: 128 }),
  /** KIE.ai voice ID once preparation is complete */
  voiceId: varchar("voiceId", { length: 128 }),
  /** Display name for this voice */
  name: varchar("name", { length: 120 }),
  /** Source: 'url' or 'upload' */
  sourceType: varchar("sourceType", { length: 16 }).default("url"),
  /** Original audio URL (if URL source) */
  voiceUrl: text("voiceUrl"),
  /** KIE.ai uploaded file URL (if file upload source) */
  uploadedUrl: text("uploadedUrl"),
  /** Trim start in seconds */
  vocalStartS: float("vocalStartS").default(0),
  /** Trim end in seconds */
  vocalEndS: float("vocalEndS").default(10),
  /** Language of the voice */
  language: varchar("language", { length: 16 }).default("en"),
  status: mysqlEnum("vcStatus", ["PENDING", "SUCCESS", "FAILED"]).default("PENDING").notNull(),
  errorMessage: text("vcErrorMessage"),
  createdAt: timestamp("vcCreatedAt").defaultNow().notNull(),
  updatedAt: timestamp("vcUpdatedAt").defaultNow().onUpdateNow().notNull(),
});

export type VoiceClone = typeof voiceClones.$inferSelect;
export type InsertVoiceClone = typeof voiceClones.$inferInsert;
