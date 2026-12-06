import { NextResponse } from "next/server";
import { withErrors } from "@/lib/api";
import { getCategories } from "@/lib/articles";

// GET /api/categories   (public)
export const GET = withErrors(async () => NextResponse.json(await getCategories()));
