import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// An error that carries an HTTP status. Thrown by helpers, turned into JSON by withErrors.
export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export const jsonError = (error: string, status: number) => NextResponse.json({ error }, { status });

// Wraps a route handler so every failure becomes the same { error } JSON shape.
export function withErrors<C>(fn: (req: NextRequest, ctx: C) => Promise<Response>) {
  return async (req: NextRequest, ctx: C) => {
    try {
      return await fn(req, ctx);
    } catch (e) {
      if (e instanceof HttpError) return jsonError(e.message, e.status);
      console.error(e);
      return jsonError("Internal server error", 500);
    }
  };
}

export async function readJson(req: Request): Promise<unknown> {
  try {
    return await req.json();
  } catch {
    throw new HttpError(400, "Request body must be valid JSON");
  }
}
