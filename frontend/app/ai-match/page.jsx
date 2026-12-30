export default function AiMatchPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-slate-900">AI Resume Match</h1>
      <p className="mt-1 text-sm text-slate-600">
        Paste a job description and upload your resume to analyze skill alignment (AI API integration coming in later weeks).
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Left Input Panel */}
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div>
            <label className="block text-sm font-semibold text-slate-900">Job Description</label>
            <textarea
              rows={7}
              placeholder="Paste Job Description..."
              className="mt-2 w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-800 focus:border-slate-900 focus:outline-none"
            />
          </div>

          <div className="rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center">
            <p className="text-sm font-medium text-slate-700">Upload Resume PDF</p>
            <p className="mt-1 text-xs text-slate-500">PDF up to 5 MB (Placeholder UI)</p>
          </div>

          <button
            type="button"
            className="w-full rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Analyze Fit with AI
          </button>
        </div>

        {/* Right Output Panel */}
        <div className="space-y-6 rounded-xl border border-slate-200 bg-slate-50 p-6">
          <div className="flex items-center justify-between rounded-lg bg-white p-5 shadow-sm">
            <div>
              <p className="text-sm font-medium text-slate-500">Estimated Compatibility</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">Match Score: 82%</p>
            </div>
            <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-slate-900 text-sm font-bold text-slate-900">
              82%
            </div>
          </div>

          <div className="rounded-lg bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">Missing Keywords</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-600">
              <li>GraphQL &amp; Apollo Client</li>
              <li>Unit Testing (Jest / React Testing Library)</li>
              <li>CI/CD Pipeline Automation</li>
            </ul>
          </div>

          <div className="rounded-lg bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">Suggested Improvements</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-600">
              <li>
                Quantify frontend performance gains (e.g., load time reduction) in your internship
                experience.
              </li>
              <li>
                Add a dedicated Skills section highlighting TypeScript and REST API integration.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}