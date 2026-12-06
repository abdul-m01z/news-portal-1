import { z } from "zod";
import { HttpError } from "@/lib/api";

const required = (label: string) => z.string(`${label} is required`).trim().min(1, `${label} is required`);

const email = required("Email").toLowerCase().pipe(z.email("Enter a valid email address"));

export const loginSchema = z.object({
  email,
  password: z.string("Password is required").min(1, "Password is required")
});

export const registerSchema = z.object({
  name: required("Name").pipe(z.string().min(2, "Name must be at least 2 characters").max(60)),
  email,
  password: z.string("Password is required").min(8, "Password must be at least 8 characters").max(72)
});

export const articleSchema = z.object({
  title: required("Title").pipe(z.string().min(3, "Title must be at least 3 characters").max(200)),
  excerpt: required("Excerpt").pipe(z.string().min(10, "Excerpt must be at least 10 characters").max(300)),
  content: required("Content").pipe(z.string().min(20, "Content must be at least 20 characters")),
  categoryId: z.string("Category is required").regex(/^[0-9a-f]{24}$/i, "Category is required"),
  image: z
    .string()
    .trim()
    .optional()
    .transform((v) => v || undefined)
    .refine((v) => !v || v.startsWith("/") || v.startsWith("https://"), "Image must be a valid URL or path"),
  featured: z.boolean().default(false),
  // comma separated string or array of strings
  tags: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((v) => (typeof v === "string" ? v.split(",") : (v ?? [])))
    .transform((list) => [...new Set(list.map((t) => t.trim().toLowerCase()).filter(Boolean))].slice(0, 5))
});

export const listQuerySchema = z.object({
  q: z.string().trim().optional(),
  category: z.string().trim().optional(), // category name, e.g. Technology
  sort: z.enum(["newest", "oldest"]).default("newest"),
  page: z.coerce.number().int().min(1, "page must be 1 or more").default(1),
  limit: z.coerce.number().int().min(1).max(50, "limit must be 50 or less").default(10)
});

export type ArticleInput = z.infer<typeof articleSchema>;

// Parse input or throw a 400 with the first problem.
export function parse<T extends z.ZodType>(schema: T, data: unknown): z.output<T> {
  const result = schema.safeParse(data);
  if (!result.success) throw new HttpError(400, result.error.issues[0].message);
  return result.data;
}
