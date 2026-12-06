import { NextResponse } from "next/server";
import { readJson, withErrors } from "@/lib/api";
import { createUser } from "@/lib/users";
import { parse, registerSchema } from "@/lib/validation";

// POST /api/auth/register  (public)
export const POST = withErrors(async (req) => {
  const data = parse(registerSchema, await readJson(req));
  return NextResponse.json(await createUser(data), { status: 201 });
});
