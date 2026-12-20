import { cookies } from "next/headers";
import {
  revokeSessionValueBounded,
} from "../../lib/session.js";

export const runtime = "nodejs";

export async function POST() {
  const cookieStore = await cookies();
  let revocationSucceeded = false;
  try {
    revocationSucceeded = await revokeSessionValueBounded(
      cookieStore.get("chronova_session")?.value
    );
  } catch (error) {
    console.error("Logout revocation error:", error);
  }
  cookieStore.delete("chronova_session");

  if (!revocationSucceeded) {
    return Response.json(
      {
        message:
          "Logged out locally, but server-side revocation could not be confirmed.",
        revocationConfirmed: false,
      },
      { status: 503 }
    );
  }

  return Response.json({
    message: "Logged out",
    revocationConfirmed: true,
  });
}
