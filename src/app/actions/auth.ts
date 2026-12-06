"use server";

import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";
import { HttpError } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { createUser } from "@/lib/users";
import { loginSchema, parse, registerSchema } from "@/lib/validation";
import type { ActionState } from "@/types/action";

// Only allow redirects to paths inside this site.
function safePath(value: FormDataEntryValue | null) {
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//") ? value : null;
}

async function loginAndRedirect(email: string, password: string, callbackUrl: string | null): Promise<never> {
  await signIn("credentials", { email, password, redirect: false });
  const user = await prisma.user.findUnique({ where: { email }, select: { role: true } });
  redirect(callbackUrl ?? (user?.role === "ADMIN" ? "/admin" : "/dashboard"));
}

export async function loginAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    const { email, password } = parse(loginSchema, Object.fromEntries(formData));
    await loginAndRedirect(email, password, safePath(formData.get("callbackUrl")));
  } catch (e) {
    if (e instanceof HttpError) return { error: e.message };
    if (e instanceof AuthError) return { error: "Invalid email or password" };
    throw e; // includes the redirect
  }
  return {};
}

export async function registerAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    const data = parse(registerSchema, Object.fromEntries(formData));
    await createUser(data);
    await loginAndRedirect(data.email, data.password, null);
  } catch (e) {
    if (e instanceof HttpError) return { error: e.message };
    if (e instanceof AuthError) return { error: "Account created, but automatic login failed. Please log in." };
    throw e;
  }
  return {};
}

export async function logoutAction() {
  await signOut({ redirectTo: "/" });
}
