import Link from "next/link";

export default function RoleDetailPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-sm text-slate-500">
        <Link href="/dashboard" className="hover:underline">
          Dashboard
        </Link>{" "}
        / Frontend Intern — Acme
      </p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">Frontend Intern</h1>
      <p className="text-base text-slate-600">Acme Corp • Remote</p>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Main Details */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">Role Description</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Build and ship responsive React and TypeScript interfaces for Acme&apos;s core web
              platform. Collaborate closely with product designers and back-end engineers to
              improve accessibility, state management, and page performance.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">Requirements</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
              <li className="flex items-center gap-2.5">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300" />
                Proficiency in React, TypeScript, and modern CSS
              </li>
              <li className="flex items-center gap-2.5">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300" />
                Experience working with REST APIs and Git workflows
              </li>
              <li className="flex items-center gap-2.5">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300" />
                Strong problem-solving skills and attention to UI detail
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">Notes</h2>
            <textarea
              rows={4}
              placeholder="Add interview notes..."
              className="mt-3 w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-800 focus:border-slate-900 focus:outline-none"
            />
          </div>
        </div>

        {/* Metadata Sidebar */}
        <aside className="h-fit rounded-xl border border-slate-200 bg-slate-50 p-6">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-600">Status</label>
              <select
                defaultValue="Interview"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                <option>Saved</option>
                <option>Applied</option>
                <option>Interview</option>
                <option>Offer</option>
              </select>
            </div>

            <div>
              <p className="text-sm text-slate-500">Application Date</p>
              <p className="mt-1 text-base font-bold text-slate-900">Oct 12, 2026</p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Salary / Stipend</p>
              <p className="mt-1 text-base font-bold text-slate-900">₹ 25,000/mo</p>
            </div>

            <Link
              href="/ai-match"
              className="block w-full rounded-lg bg-slate-900 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Run AI Match
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}