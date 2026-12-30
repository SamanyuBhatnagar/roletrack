import Link from "next/link";

export default function Card({ title, description, image, actionLabel, actionHref }) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div>
        {image && (
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-lg font-bold text-slate-800">
            {image}
          </div>
        )}
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
      </div>

      {actionLabel && actionHref && (
        <div className="mt-6">
          <Link
            href={actionHref}
            className="inline-flex items-center text-sm font-semibold text-slate-900 hover:underline"
          >
            {actionLabel} &rarr;
          </Link>
        </div>
      )}
    </div>
  );
}