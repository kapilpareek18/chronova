
import {
  randomBytes,
  scrypt as scryptCallback,
} from "node:crypto";

import { promisify } from "node:util";

import { connectDB } from "../../lib/db.js";
import User from "../../models/User.js";

export const runtime = "nodejs";

const scrypt = promisify(scryptCallback);

async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");

  const derivedKey = await scrypt(
    password,
    salt,
    64
  );

  return `scrypt:${salt}:${Buffer.from(
    derivedKey
  ).toString("hex")}`;
}

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const name = String(body.name || "").trim();
    const email = String(body.email || "")
      .trim()
      .toLowerCase();

    const password = String(body.password || "");

    if (!name || !email || !password) {
      return Response.json(
        {
          message: "Name, email and password are required."
        },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return Response.json(
        {
          message: "Password must contain at least 6 characters."
        },
        { status: 400 }
      );
    }

    const existingUser = await User.findOne({
      $or: [{ email }, { name }],
    });

    if (existingUser) {
      return Response.json(
        {
          message: "An account with this name or email already exists."
        },
        { status: 409 }
      );
    }

    await User.create({
      name,
      email,
      password: await hashPassword(password),
    });

    return Response.json(
      {
        message: "Signup successful"
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Signup API error:", error);

    return Response.json(
      {
        message: "Signup is temporarily unavailable. Please try again."
      },
      { status: 500 }
    );
  }
}
