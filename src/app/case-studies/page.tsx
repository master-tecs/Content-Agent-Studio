import { ArrowUpRight, BarChart3, Camera, FlameKindling, Trophy } from "lucide-react";
import Footer from "../components/Footer";

const caseStudies = [
  {
    company: "NorthWind Media",
    metric: "4.8x lift",
    description:
      "Scaled a documentary channel’s upload cadence while reducing edit revisions by 63%. The agent aligned scripts, thumbnails, and metadata across six producer pods.",
    tags: ["Long-form", "YouTube", "Editorial"],
  },
  {
    company: "Pulsewave Studios",
    metric: "72% faster",
    description:
      "A short-form agency used Content Agent to deliver platform-specific variants in under two hours. Automated shot lists and AI-polished dialogue freed editors to focus on styling.",
    tags: ["Short-form", "Agency", "Multi-platform"],
  },
  {
    company: "Momentum Athletics",
    metric: "35% retention gain",
    description:
      "This DTC brand reworked its tutorial series using agent insights. Retention curves stabilised, and rerun ads now reference the highest-performing hooks.",
    tags: ["Brand", "Tutorials", "Ads"],
  },
];

const testimonial = {
  quote:
    "“We merged analytics, creative briefs, and asset generation into one canvas. The team finally spends time crafting stories instead of chasing context.”",
  author: "Leah Porter",
  role: "Head of Content, NorthWind Media",
};

const pillars = [
  {
    title: "Signal to story, instantly",
    description:
      "Every chart is paired with creative prescriptives. No more dumping CSVs into decks—your editors get actionable direction the moment the agent finishes analysing.",
    icon: BarChart3,
  },
  {
    title: "Creative velocity unlocked",
    description:
      "Context-aware scripts, shot breakdowns, and thumbnail prompts keep teams shipping regardless of timezone. Everyone works from the same source of truth.",
    icon: Camera,
  },
  {
    title: "Outcomes you can prove",
    description:
      "Cache transcripts, track experiment impact, and export highlights straight to stakeholders. Content Agent keeps a pulse on performance so you can scale with confidence.",
    icon: Trophy,
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <main className="flex min-h-screen flex-col bg-slate-950 text-slate-50">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.35),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(236,72,153,0.3),_transparent_65%)]" />
        <div className="container relative mx-auto max-w-5xl px-4 pb-24 pt-28 md:pb-28 md:pt-36">
          <div className="space-y-6 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white/70 backdrop-blur">
              <FlameKindling className="h-4 w-4 text-rose-200" />
              Case studies
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl md:leading-[1.05]">
              High-performing teams trust Content Agent to steer every launch.
            </h1>
            <p className="mx-auto max-w-3xl text-lg text-slate-200 md:text-xl">
              From viral shorts to scripted originals, we give creators the clarity to iterate fast and the intelligence to justify every decision.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-white text-slate-900">
        <div className="container mx-auto max-w-6xl px-4 py-16 md:py-20">
          <div className="grid gap-6 md:grid-cols-3">
            {caseStudies.map((story) => (
              <div
                key={story.company}
                className="flex h-full flex-col rounded-3xl border border-slate-200/70 bg-slate-50 p-8 shadow-[0_40px_80px_-48px_rgba(15,23,42,0.45)] transition hover:-translate-y-1 hover:border-slate-900/15 hover:bg-white"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-slate-900">{story.company}</h2>
                  <span className="rounded-full bg-blue-600/10 px-3 py-1 text-xs font-semibold text-blue-600">
                    {story.metric}
                  </span>
                </div>
                <p className="mt-4 text-sm text-slate-600">{story.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {story.tags.map((tag) => (
                    <span
                      key={`${story.company}-${tag}`}
                      className="rounded-full border border-slate-900/10 bg-white px-3 py-1 text-xs font-semibold text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href="#"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition hover:text-blue-600"
                >
                  Read full story
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/5 bg-slate-950">
        <div className="container mx-auto max-w-5xl px-4 py-20 md:py-24">
          <div className="rounded-3xl border border-white/10 bg-white/[0.07] p-10 text-center text-slate-200 shadow-[0_40px_90px_-60px_rgba(59,130,246,0.65)]">
            <p className="text-xl leading-relaxed text-white md:text-2xl">
              {testimonial.quote}
            </p>
            <div className="mt-6 text-sm font-semibold uppercase tracking-wide text-white/70">
              {testimonial.author} &nbsp;•&nbsp; {testimonial.role}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 text-slate-900 md:py-24">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="space-y-4 text-center">
            <span className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-900/70">
              What we deliver
            </span>
            <h2 className="text-3xl font-semibold md:text-4xl">
              When teams switch to Content Agent, they win on clarity, speed, and proof.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-3xl border border-slate-200/70 bg-slate-50 p-6 shadow-[0_30px_60px_-45px_rgba(15,23,42,0.4)] transition hover:-translate-y-1 hover:border-slate-900/15 hover:bg-white"
              >
                <div className="inline-flex rounded-full bg-slate-900/5 p-2 text-slate-900">
                  <pillar.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
    </>
  );
}

