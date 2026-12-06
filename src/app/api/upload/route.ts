import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { HttpError, withErrors } from "@/lib/api";
import { requireSession } from "@/lib/session";

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

function parseCloudinaryUrl(raw: string | undefined) {
  if (!raw) throw new HttpError(500, "Cloudinary is not configured");
  const match = raw.match(/^cloudinary:\/\/([^:]+):([^@]+)@([^/]+)$/);
  if (!match) throw new HttpError(500, "Invalid CLOUDINARY_URL format");
  return { apiKey: match[1], apiSecret: match[2], cloudName: match[3] };
}

// POST /api/upload   (ADMIN)
export const POST = withErrors(async (req) => {
  await requireSession("ADMIN");

  const formData = await req.formData().catch(() => {
    throw new HttpError(400, "Request must be multipart/form-data");
  });
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    throw new HttpError(400, "Image file is required");
  }
  if (!file.type.startsWith("image/")) {
    throw new HttpError(400, "Only image files are allowed");
  }
  if (file.size > MAX_BYTES) {
    throw new HttpError(400, "Image must be 5 MB or smaller");
  }

  const { apiKey, apiSecret, cloudName } = parseCloudinaryUrl(process.env.CLOUDINARY_URL);
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const folder = "news-portal";
  const signature = crypto
    .createHash("sha1")
    .update(`folder=${folder}&timestamp=${timestamp}${apiSecret}`)
    .digest("hex");

  const body = new FormData();
  body.append("file", file);
  body.append("api_key", apiKey);
  body.append("timestamp", timestamp);
  body.append("folder", folder);
  body.append("signature", signature);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: "POST",
    body,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new HttpError(502, err?.error?.message ?? "Cloudinary upload failed");
  }

  const data = (await res.json()) as { secure_url?: string };
  if (!data.secure_url) throw new HttpError(502, "Cloudinary did not return an image URL");

  return NextResponse.json({ url: data.secure_url }, { status: 201 });
});
