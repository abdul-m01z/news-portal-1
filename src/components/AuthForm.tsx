"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction, registerAction } from "@/app/actions/auth";

interface AuthFormProps {
  mode: "login" | "register";
  callbackUrl?: string;
}

export default function AuthForm({ mode, callbackUrl }: AuthFormProps) {
  const isLogin = mode === "login";
  const [state, formAction, pending] = useActionState(isLogin ? loginAction : registerAction, {});

  return (
    <form action={formAction} noValidate className="mx-auto max-w-md space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {callbackUrl && <input type="hidden" name="callbackUrl" value={callbackUrl} />}
      {!isLogin && (
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-semibold">Full name</label>
          <input id="name" name="name" autoComplete="name" className="form-input" />
        </div>
      )}
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-semibold">Email address</label>
        <input id="email" name="email" type="email" autoComplete="email" className="form-input" />
      </div>
      <div>
        <label htmlFor="password" className="mb-1 block text-sm font-semibold">Password</label>
        <input id="password" name="password" type="password" autoComplete={isLogin ? "current-password" : "new-password"} className="form-input" />
      </div>
      {state.error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{state.error}</p>}
      <button type="submit" disabled={pending} className="w-full rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-800 disabled:opacity-50">
        {pending ? "Please wait..." : isLogin ? "Log in" : "Create account"}
      </button>
      <p className="text-center text-sm text-slate-600">
        {isLogin ? "No account yet? " : "Already registered? "}
        <Link href={isLogin ? "/register" : "/login"} className="font-semibold text-amber-800">
          {isLogin ? "Register" : "Log in"}
        </Link>
      </p>
    </form>
  );
}
