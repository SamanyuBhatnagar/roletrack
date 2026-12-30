"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [role, setRole] = useState("Student");

  return (
    <div className="flex items-center justify-center px-4 py-14 sm:px-6">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-center text-2xl font-bold text-slate-900">Sign in to RoleTrack</h1>
        <p className="mt-1 text-center text-sm text-slate-500">
          Access your tracked applications and AI match reports.
        </p>

        <form className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Password</label>
            <input
              type="password"
              placeholder="••••••••••••"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            />
          </div>

          {/* Role Toggle */}
          <div className="grid grid-cols-2 overflow-hidden rounded-lg border border-slate-300 text-sm font-medium">
            {["Student", "Recruiter"].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setRole(option)}
                className={`py-2 transition ${
                  role === option
                    ? "bg-slate-900 text-white"
                    : "bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="w-full rounded-lg bg-slate-900 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Log In
          </button>
        </form>

        <div className="mt-6 border-t border-slate-200 pt-4 text-center text-sm text-slate-600">
          Don&apos;t have an account?{" "}
          <Link href="/dashboard" className="font-semibold text-slate-900 underline">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}