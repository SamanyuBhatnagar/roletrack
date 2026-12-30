import Link from "next/link";

const stats = [
  { label: "Applied", count: 14 },
  { label: "Interviews", count: 4 },
  { label: "Offers", count: 1 },
  { label: "Saved", count: 8 },
];

const columns = [
  {
    title: "Saved (2)",
    roles: [
      { title: "Frontend Intern", company: "Acme Corp", meta: "Saved Oct 12 • Remote" },
      { title: "Backend Intern", company: "Acme Corp", meta: "Due Oct 18 • Remote" },
    ],
  },
  {
    title: "Applied (2)",
    roles: [
      { title: "Software Engineer", company: "Beta Tech", meta: "Applied Oct 10 • On-site" },
      { title: "UX Engineer", company: "Zeta Inc", meta: "Applied Oct 14 • Hybrid" },
    ],
  },
  {
    title: "Interview (2)",
    roles: [
      { title: "Fullstack Intern", company: "Gamma Co", meta: "Round 2 • Oct 20" },
      { title: "React Developer", company: "Nexus", meta: "Technical • Oct 22" },
    ],
  },
  {
    title: "Offer (1)",
    roles: [
      { title: "Frontend Intern", company: "Acme Corp", meta: "Offer ₹25,000/mo" },
    ],
  },
];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Application Dashboard</h1>
          <p className="mt-1 text-sm text-slate-600">
            Track your active job and internship pipeline across every stage.
          </p>
        </div>
        <button
          type="button"
          className="w-fit rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          + Add Role
        </button>
      </div>

      {/* Stat Cards */}
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{stat.count}</p>
          </div>
        ))}
      </div>

      {/* Pipeline Columns */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {columns.map((col) => (
          <div key={col.title} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-700">
              {col.title}
            </h2>
            <div className="space-y-3">
              {col.roles.map((role, idx) => (
                <Link
                  key={`${role.title}-${idx}`}
                  href="/roles"
                  className="block rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-400"
                >
                  <p className="font-semibold text-slate-900">{role.title}</p>
                  <p className="text-sm text-slate-600">{role.company}</p>
                  <p className="mt-2 text-xs text-slate-500">{role.meta}</p>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}