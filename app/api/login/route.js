
import {
  scrypt as scryptCallback,
  timingSafeEqual,
  randomBytes,
} from "node:crypto";

import { promisify } from "node:util";

import { connectDB } from "../../lib/db.js";
import { setSessionCookie } from "../../lib/session.js";
import User from "../../models/User.js";

export const runtime = "nodejs";

const scrypt = promisify(scryptCallback);

async function verifyPassword(password, storedPassword) {
  // Support existing plain-text accounts
  if (!storedPassword.startsWith("scrypt:")) {
    return password === storedPassword;
  }

  const [, salt, storedHash] = storedPassword.split(":");

  if (!salt || !storedHash) {
    return false;
  }

  const derivedKey = await scrypt(password, salt, 64);

  const actual = Buffer.from(derivedKey);
  const expected = Buffer.from(storedHash, "hex");

  return (
    actual.length === expected.length &&
    timingSafeEqual(actual, expected)
  );
}

async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");

  const derivedKey = await scrypt(password, salt, 64);

  return `scrypt:${salt}:${Buffer.from(
    derivedKey
  ).toString("hex")}`;
}

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const name = String(body.name || "").trim();
    const password = String(body.password || "");

    if (!name || !password) {
      return Response.json(
        {
          message: "Name and password are required."
        },
        { status: 400 }
      );
    }

    const user = await User.findOne({ name });

    if (!user) {
      return Response.json(
        {
          message: "User not found."
        },
        { status: 401 }
      );
    }

    const validPassword = await verifyPassword(
      password,
      user.password
    );

    if (!validPassword) {
      return Response.json(
        {
          message: "Incorrect password."
        },
        { status: 401 }
      );
    }

    await setSessionCookie(String(user._id));

    // Upgrade old plain-text password after successful login
    if (!user.password.startsWith("scrypt:")) {
      user.password = await hashPassword(password);
      await user.save();
    }

    return Response.json(
      {
        message: "Login successful",
        user: {
          name: user.name,
          email: user.email,
        },
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Login API error:", error);

    return Response.json(
      {
        message: "Login is temporarily unavailable. Please try again."
      },
      { status: 500 }
    );
  }
}
