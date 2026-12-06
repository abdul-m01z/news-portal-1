import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { HttpError } from "@/lib/api";

// For Route Handlers and Server Actions: throws 401 / 403.
export async function requireSession(role?: "ADMIN") {
  const session = await auth();
  if (!session?.user) throw new HttpError(401, "You must be logged in");
  if (role && session.user.role !== role) throw new HttpError(403, "You are not allowed to do this");
  return session.user;
}

// For Server Component pages: redirects instead of throwing.
export async function requirePageUser(role?: "ADMIN") {
  const session = await auth();
  if (!session?.user) redirect("/login");
  if (role && session.user.role !== role) redirect("/forbidden");
  return session.user;
}
