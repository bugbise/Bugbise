import { desc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertLead,
  InsertUser,
  Lead,
  User,
  leads,
  users,
} from "../drizzle/schema";

let _db: ReturnType<typeof drizzle> | null = null;
const memoryLeads: Lead[] = [];
const memoryUsers = new Map<string, User>();
let memoryLeadId = 1;
let memoryUserId = 1;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const db = await getDb();
  if (!db) {
    const existing = memoryUsers.get(user.openId);
    const now = new Date();
    const record: User = {
      id: existing?.id ?? memoryUserId++,
      openId: user.openId,
      name:
        user.name !== undefined
          ? (user.name ?? null)
          : (existing?.name ?? null),
      email:
        user.email !== undefined
          ? (user.email ?? null)
          : (existing?.email ?? null),
      loginMethod:
        user.loginMethod !== undefined
          ? (user.loginMethod ?? null)
          : (existing?.loginMethod ?? null),
      role: user.role ?? existing?.role ?? "user",
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
      lastSignedIn: user.lastSignedIn ?? now,
    };
    memoryUsers.set(user.openId, record);
    return;
  }
  const values: InsertUser = { openId: user.openId };
  const updateSet: Record<string, unknown> = {};
  const textFields = ["name", "email", "loginMethod"] as const;
  for (const field of textFields) {
    if (user[field] !== undefined) {
      values[field] = user[field] ?? null;
      updateSet[field] = user[field] ?? null;
    }
  }
  if (user.lastSignedIn !== undefined) {
    values.lastSignedIn = user.lastSignedIn;
    updateSet.lastSignedIn = user.lastSignedIn;
  }
  if (user.role !== undefined) {
    values.role = user.role;
    updateSet.role = user.role;
  }
  values.lastSignedIn ??= new Date();
  if (Object.keys(updateSet).length === 0) updateSet.lastSignedIn = new Date();
  await db
    .insert(users)
    .values(values)
    .onDuplicateKeyUpdate({ set: updateSet });
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) return memoryUsers.get(openId);
  const result = await db
    .select()
    .from(users)
    .where(eq(users.openId, openId))
    .limit(1);
  return result[0];
}

export async function createLead(input: InsertLead): Promise<Lead | undefined> {
  const db = await getDb();
  if (!db) {
    const now = new Date();
    const record: Lead = {
      id: memoryLeadId++,
      name: input.name,
      company: input.company ?? null,
      email: input.email,
      phone: input.phone ?? null,
      interestedIn: input.interestedIn,
      budget: input.budget ?? null,
      message: input.message,
      attachmentUrl: input.attachmentUrl ?? null,
      mode: input.mode ?? "growth",
      status: input.status ?? "NEW",
      source: input.source ?? "website",
      createdAt: now,
      updatedAt: now,
    };
    memoryLeads.unshift(record);
    return record;
  }
  const result = await db.insert(leads).values(input);
  const id = Number(result[0].insertId);
  const created = await db
    .select()
    .from(leads)
    .where(eq(leads.id, id))
    .limit(1);
  return created[0];
}

export async function listLeads(): Promise<Lead[]> {
  const db = await getDb();
  if (!db) return [...memoryLeads];
  return db.select().from(leads).orderBy(desc(leads.createdAt));
}

export async function updateLeadStatus(
  id: number,
  status: Lead["status"]
): Promise<Lead | undefined> {
  const db = await getDb();
  if (!db) {
    const lead = memoryLeads.find(item => item.id === id);
    if (!lead) return undefined;
    lead.status = status;
    lead.updatedAt = new Date();
    return lead;
  }
  await db.update(leads).set({ status }).where(eq(leads.id, id));
  const result = await db.select().from(leads).where(eq(leads.id, id)).limit(1);
  return result[0];
}
