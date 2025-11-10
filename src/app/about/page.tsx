import { CalendarHeart, Compass, Gem, Users } from "lucide-react";
import Footer from "../components/Footer";

const values = [
  {
    title: "Bias for clarity",
    description:
      "AI should remove ambiguity—not add to it. Every recommendation we ship is backed by clear benchmarks and explainable reasoning.",
    icon: Compass,
  },
  {
    title: "Craft first",
    description:
      "We obsess over the creator experience. Micro-interactions, pacing, and emotional beats are table stakes for the tools we build.",
    icon: Gem,
  },
  {
    title: "Human partnership",
    description:
      "The agent is here to accelerate teams, not replace them. Collaboration features and approvals are built into every workflow.",
    icon: Users,
  },
];

const timeline = [
  {
    year: "2023",
    headline: "Prototype to production",
    description:
      "Started as an internal tool to audit hundreds of shorts. Landed seed funding to scale the intelligence layer.",
  },
  {
    year: "2024",
    headline: "Agent-first UX",
    description:
      "Launched the first conversational workspace for video teams. Introduced generative assets tied to real performance data.",
  },
  {
    year: "2025",
    headline: "Global creator network",
    description:
      "Serving multi-market media houses, with entitlement-aware plans and agency tooling layered on top.",
  },
];

export default function AboutPage() {
  return (
    <>
      <main className="flex min-h-screen flex-col bg-slate-950 text-slate-50">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.32),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(236,72,153,0.24),_transparent_65%)]" />
        <div className="container relative mx-auto max-w-5xl px-4 pb-24 pt-28 md:pb-28 md:pt-36">
          <div className="space-y-8 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white/70 backdrop-blur">
              <CalendarHeart className="h-4 w-4 text-rose-200" />
              Our story
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl md:leading-[1.05]">
              We build creative momentum for teams that live and breathe video.
            </h1>
            <p className="mx-auto max-w-3xl text-lg text-slate-200 md:text-xl">
              Content Agent exists to make world-class production feel accessible. We combine intelligence at scale with the artistry of human storytellers, giving creators a companion that clarifies next steps—every step of the way.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-white text-slate-900">
        <div className="container mx-auto max-w-5xl px-4 py-16 md:py-20">
          <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold md:text-4xl">
                An engineering and creative team built for hybrid storytelling.
              </h2>
              <p className="text-base text-slate-600 md:text-lg">
                We’re product designers, ex-editors, data scientists, and growth strategists united by the belief that AI should feel like a partner—not a black box. From our earliest prototypes we focused on weaving context, craft, and controls into a single interface.
              </p>
              <p className="text-base text-slate-600">
                Today, Content Agent powers production roadmaps across creator collectives, in-house media labs, and agency pods shipping for Fortune 500 brands. Our blueprint is simple: surface the right signal, then let teams act on it instantly.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-8 shadow-[0_40px_80px_-60px_rgba(15,23,42,0.4)]">
              <div className="grid gap-6 text-sm text-slate-600 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center">
                  <p className="text-2xl font-semibold text-slate-900">12+</p>
                  <p className="mt-2 text-xs uppercase tracking-wide text-slate-500">
                    countries represented
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center">
                  <p className="text-2xl font-semibold text-slate-900">80%</p>
                  <p className="mt-2 text-xs uppercase tracking-wide text-slate-500">
                    product & engineering
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center">
                  <p className="text-2xl font-semibold text-slate-900">24/7</p>
                  <p className="mt-2 text-xs uppercase tracking-wide text-slate-500">
                    creator support coverage
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/5 bg-slate-950">
        <div className="container mx-auto max-w-6xl px-4 py-20 md:py-24">
          <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-start">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/60">
                What guides us
              </span>
              <h2 className="text-3xl font-semibold text-white md:text-4xl">
                Principles that keep us grounded as we scale.
              </h2>
              <p className="text-base text-slate-200/80">
                From the first call to every release note, we hold ourselves to the same bar our customers hold for their own work. Here’s how that shows up.
              </p>
            </div>
            <div className="grid gap-5">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="group flex items-start gap-5 rounded-3xl border border-white/10 bg-white/[0.06] p-6 transition hover:border-white/25 hover:bg-white/[0.1]"
                >
                  <div className="rounded-full border border-white/10 bg-white/10 p-3 text-blue-200">
                    <value.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-200/80">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 text-slate-900 md:py-24">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="space-y-4 text-center">
            <p className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-900/70">
              Growth snapshots
            </p>
            <h2 className="text-3xl font-semibold md:text-4xl">
              A timeline built on shipping, learning, and listening to creators.
            </h2>
          </div>
          <div className="mt-12 space-y-6">
            {timeline.map((entry, index) => (
              <div
                key={entry.year}
                className="rounded-3xl border border-slate-200/70 bg-slate-50 p-6 shadow-[0_30px_60px_-50px_rgba(15,23,42,0.45)] transition hover:-translate-y-1 hover:border-slate-900/15 hover:bg-white"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                      {entry.year}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-slate-900">
                      {entry.headline}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 md:max-w-md">
                    {entry.description}
                  </p>
                </div>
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

