import { getSessionUserId } from "../../lib/session.js";

export const runtime = "nodejs";

export async function GET() {
  const userId = await getSessionUserId();
  return Response.json({ authenticated: Boolean(userId) });
}
