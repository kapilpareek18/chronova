import {
  createHmac,
  randomBytes,
  timingSafeEqual,
  createHash,
} from "node:crypto";
import { cookies } from "next/headers";
import { connectDB } from "./db.js";
import RevokedSession from "../models/RevokedSession.js";

const SESSION_COOKIE = "chronova_session";
const SESSION_SECRET = process.env.SESSION_SECRET;
export const SESSION_LIFETIME_MS = 60 * 60 * 24 * 7 * 1000;
export const REVOCATION_TIMEOUT_MS = 2000;
const REVOCATION_LOOKUP_TIMEOUT_MS = 5000;
const FUTURE_CLOCK_SKEW_MS = 5 * 60 * 1000;

if (!SESSION_SECRET) {
  throw new Error("SESSION_SECRET is missing in .env");
}

function sign(value) {
  return createHmac("sha256", SESSION_SECRET)
    .update(value)
    .digest("base64url");
}

export function createSessionValue(userId) {
  return createSessionValueAt(userId, Date.now());
}

export function createSessionValueAt(userId, issuedAt, sessionId) {
  const payload = `${userId}.${issuedAt}.${sessionId || randomBytes(16).toString("base64url")}`;
  return `${payload}.${sign(payload)}`;
}

export function validateSessionValue(value, now = Date.now()) {
  if (!value || typeof value !== "string") return null;

  const parts = value.split(".");
  if (parts.length !== 4) return null;

  const [userId, timestampText, sessionId, signature] = parts;
  if (
    !userId ||
    !/^\d+$/.test(timestampText) ||
    !sessionId ||
    !signature
  ) {
    return null;
  }

  const payload = `${userId}.${timestampText}.${sessionId}`;
  const expected = sign(payload);
  const actualBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  if (
    actualBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(actualBuffer, expectedBuffer)
  ) {
    return null;
  }

  const issuedAt = Number(timestampText);
  if (!Number.isSafeInteger(issuedAt)) return null;
  if (issuedAt > now + FUTURE_CLOCK_SKEW_MS) return null;
  if (issuedAt < now - SESSION_LIFETIME_MS) return null;

  return { userId, sessionId };
}

function sessionIdHash(sessionId) {
  return createHash("sha256").update(sessionId).digest("hex");
}

async function isRevoked(sessionId) {
  await connectDB({
    serverSelectionTimeoutMS: REVOCATION_LOOKUP_TIMEOUT_MS,
  });
  return Boolean(
    await RevokedSession.exists({
      sessionIdHash: sessionIdHash(sessionId),
    })
  );
}

export async function revokeSessionValue(value, now = Date.now()) {
  const session = validateSessionValue(value, now);
  if (!session) return false;

  await connectDB({ serverSelectionTimeoutMS: REVOCATION_TIMEOUT_MS });
  await RevokedSession.updateOne(
    { sessionIdHash: sessionIdHash(session.sessionId) },
    {
      $set: {
        expiresAt: new Date(now + SESSION_LIFETIME_MS),
      },
    },
    { upsert: true, maxTimeMS: REVOCATION_TIMEOUT_MS }
  );
  return true;
}

export async function revokeSessionValueBounded(value) {
  return revokeSessionValue(value);
}

export async function setSessionCookie(userId) {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, createSessionValue(userId), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_LIFETIME_MS / 1000,
  });
}

export async function getSessionUserId() {
  const cookieStore = await cookies();
  const session = validateSessionValue(
    cookieStore.get(SESSION_COOKIE)?.value
  );
  if (!session) return null;

  try {
    if (await isRevoked(session.sessionId)) return null;
  } catch (error) {
    console.error("Session revocation check failed:", error);
    return null;
  }
  return session.userId;
}
