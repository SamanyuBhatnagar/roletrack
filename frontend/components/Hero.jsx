import Link from "next/link";

export default function Hero() {
  return (
    <section className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
        {/* Left Copy */}
        <div>
          <span className="inline-block rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
            AI-Assisted Career Tracker
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Track Every Role. Land Faster.
          </h1>
          <p className="mt-4 max-w-xl text-base text-slate-600 sm:text-lg">
            Organize applications, track interviews, and land your next job with clarity.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/dashboard"
              className="rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Get Started
            </Link>
            <Link
              href="/ai-match"
              className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
            >
              Try AI Match
            </Link>
          </div>
        </div>

        {/* Right Visual Placeholder */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-medium uppercase text-slate-400">Active Pipeline</p>
              <p className="text-lg font-bold text-slate-900">Fall 2026 Applications</p>
            </div>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
              82% Avg AI Fit
            </span>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Applied", value: "14" },
              { label: "Interviews", value: "4" },
              { label: "Offers", value: "1" },
              { label: "Saved", value: "8" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-lg bg-slate-50 p-3 text-center">
                <p className="text-xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 space-y-2.5">
            <div className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2.5">
              <div>
                <p className="text-sm font-semibold text-slate-900">Frontend Intern</p>
                <p className="text-xs text-slate-500">Acme Corp • Remote</p>
              </div>
              <span className="rounded bg-slate-900 px-2 py-1 text-xs font-medium text-white">
                Offer
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2.5">
              <div>
                <p className="text-sm font-semibold text-slate-900">Fullstack Intern</p>
                <p className="text-xs text-slate-500">Gamma Co • Round 2</p>
              </div>
              <span className="rounded bg-slate-200 px-2 py-1 text-xs font-medium text-slate-800">
                Interview
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}