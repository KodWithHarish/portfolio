import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

export type AppUser = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  provider: "local" | "google";
  createdAt: string;
  updatedAt: string;
};

const DATA_DIR = path.join(process.cwd(), "data");
const USERS_PATH = path.join(DATA_DIR, "users.json");

async function ensureDataFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(USERS_PATH);
  } catch {
    await fs.writeFile(USERS_PATH, "[]", "utf8");
  }
}

export async function readUsers() {
  await ensureDataFile();
  const raw = await fs.readFile(USERS_PATH, "utf8");
  return JSON.parse(raw) as AppUser[];
}

export async function writeUsers(users: AppUser[]) {
  await ensureDataFile();
  await fs.writeFile(USERS_PATH, JSON.stringify(users, null, 2), "utf8");
}

export async function findUserByEmail(email: string) {
  const users = await readUsers();
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
}

export function newUserId() {
  return crypto.randomUUID();
}
