import Hero from "@/components/Hero";
import Card from "@/components/Card";

const features = [
  {
    title: "Pipeline Board",
    description:
      "Visualize every application stage from saved to offer in one drag-and-drop board.",
    image: "01",
    actionLabel: "Open Dashboard",
    actionHref: "/dashboard",
  },
  {
    title: "Interview Reminders",
    description:
      "Never miss a follow-up or technical round with smart, automated schedule alerts.",
    image: "02",
    actionLabel: "View Role Details",
    actionHref: "/roles",
  },
  {
    title: "AI Resume Match",
    description:
      "Compare your resume against any job description to spot missing keywords fast.",
    image: "03",
    actionLabel: "Launch AI Match",
    actionHref: "/ai-match",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Everything you need for your job hunt</h2>
          <p className="mt-1 text-sm text-slate-600">
            Built to replace messy spreadsheets with a structured application workflow.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((item) => (
            <Card
              key={item.title}
              title={item.title}
              description={item.description}
              image={item.image}
              actionLabel={item.actionLabel}
              actionHref={item.actionHref}
            />
          ))}
        </div>
      </section>
    </>
  );
}