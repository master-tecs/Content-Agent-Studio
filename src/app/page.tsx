import {
  ArrowRight,
  BarChart3,
  Command,
  MessageSquare,
  Palette,
  Rocket,
  ShieldCheck,
  Sparkle,
  Wand2,
} from "lucide-react";
import AgentPulse from "./components/AgentPulse";
import YoutubeVideoForm from "./components/YoutubeVideoForm";
import Footer from "./components/Footer";

const heroStats = [
  { label: "Creator hours saved monthly", value: "42K+" },
  { label: "AI-assisted videos shipped", value: "18,900" },
  { label: "Conversion lift after optimisation", value: "3.7x" },
];

const featureHighlights = [
  {
    title: "Understand every second",
    description:
      "Run a full intelligence sweep on any video in moments—audience hooks, retention cliffs, sentiment and more.",
    icon: BarChart3,
  },
  {
    title: "Generate what’s next",
    description:
      "Ask the agent for thumbnails, titles, scripts, or shareable snippets that match the insight report.",
    icon: Wand2,
  },
  {
    title: "Ship with confidence",
    description:
      "Usage-aware entitlements, team-ready workspaces, and automated versioning keep you in control.",
    icon: ShieldCheck,
  },
];

const workflowStages = [
  {
    title: "Drop in a link",
    description:
      "Connect any YouTube URL or upload, and watch your workspace light up instantly.",
  },
  {
    title: "Digest & diagnose",
    description:
      "The agent transcribes, benchmarks, and surfaces the signals that matter for growth.",
  },
  {
    title: "Create & iterate",
    description:
      "Generate assets, collaborate with teammates, and publish with data-backed clarity.",
  },
];

const differentiators = [
  {
    title: "Human-grade strategy",
    description:
      "We blend cross-channel benchmarks with your brand voice, so the output feels bespoke—not generic AI filler.",
  },
  {
    title: "Motion-first storytelling",
    description:
      "Animated previews, storyboard-ready shot lists, and auto-highlight reels transform raw data into direction.",
  },
  {
    title: "Operations unlocked",
    description:
      "Entitlement tracking, Convex-backed persistence, and upgrade-ready billing flows let you scale confidently.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-50">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.35),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(239,68,68,0.35),_transparent_60%)]" />
        <div className="container relative mx-auto max-w-6xl px-4 pb-24 pt-28 md:pb-32 md:pt-36">
          <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white/80 shadow-lg shadow-blue-500/10 backdrop-blur">
                <Sparkle className="h-4 w-4 text-blue-200" />
                The creative copilot purpose-built for video teams
              </div>
              <div className="space-y-6">
                <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl md:leading-[1.05]">
                  Everything you need to analyse, ideate, and launch your next breakout video.
                </h1>
                <p className="max-w-xl text-lg text-slate-200 md:text-xl">
                  Give your team a single command centre—actionable intelligence, generative assets, and an always-on agent that keeps creative momentum high.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-blue-500/10 backdrop-blur">
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div className="space-y-2">
                    <p className="text-sm font-medium uppercase tracking-wide text-slate-200/80">
                      Drop a link to get started
                    </p>
                    <p className="text-base text-slate-300">
                      We’ll transcribe, benchmark, and build a tailored action plan in seconds.
                    </p>
                  </div>
                  <AgentPulse size="large" color="red" />
                </div>
                <div className="mt-6">
                  <YoutubeVideoForm />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-3">
                {heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 shadow-lg shadow-slate-900/30 backdrop-blur transition hover:border-white/20"
                  >
                    <p className="text-2xl font-semibold text-white md:text-3xl">
                      {stat.value}
                    </p>
                    <p className="text-sm text-slate-300">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/10 via-transparent to-rose-500/20 blur-3xl" />
              <div className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-[0_40px_120px_-40px_rgba(59,130,246,0.45)] backdrop-blur-xl">
                <div className="flex items-center justify-between text-sm text-slate-200">
                  <span className="inline-flex items-center gap-2 font-medium">
                    <Command className="h-4 w-4 text-blue-200" />
                    Live Agent Preview
                  </span>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/80">
                    Always-on
                  </span>
                </div>
                <div className="mt-6 space-y-4">
                  {featureHighlights.map((feature) => (
                    <div
                      key={feature.title}
                      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-white/30 hover:bg-white/[0.07]"
                    >
                      <div className="absolute inset-y-0 -left-16 w-32 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-transparent transition group-hover:translate-x-6" />
                      <div className="relative flex items-start gap-4">
                        <div className="rounded-full bg-white/10 p-2 text-blue-200">
                          <feature.icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-white">
                            {feature.title}
                          </h3>
                          <p className="mt-1 text-sm text-slate-200/80">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/10 bg-gradient-to-r from-blue-500/20 to-rose-500/20 px-5 py-4 text-sm text-white/80">
                  <div className="space-y-1">
                    <p className="font-medium text-white">“What’s my next move?”</p>
                    <p className="text-xs text-slate-200/70">
                      The agent answers with context-sensitive guidance, not generic AI fluff.
                    </p>
                  </div>
                  <MessageSquare className="h-6 w-6 text-rose-200" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.05] bg-white text-slate-900">
        <div className="container mx-auto max-w-6xl px-4 py-20 md:py-24">
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl space-y-4">
              <p className="inline-flex items-center gap-2 rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-900/70">
                <Rocket className="h-3.5 w-3.5" />
                Workflows that move at creator speed
              </p>
              <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
                A full-stack operating system for video teams that demand insight and execution, side by side.
              </h2>
            </div>
            <a
              href="#get-started"
              className="inline-flex items-center gap-2 rounded-full border border-slate-900/15 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-slate-900/30 hover:shadow-md"
            >
              See the workspace
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {featureHighlights.map((feature) => (
              <div
                key={`feature-${feature.title}`}
                className="group relative overflow-hidden rounded-3xl border border-slate-200/70 bg-slate-50 p-8 shadow-[0_40px_80px_-48px_rgba(15,23,42,0.35)] transition hover:-translate-y-1 hover:border-slate-900/15 hover:bg-white"
              >
                <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition group-hover:scale-125" />
                <div className="relative">
                  <div className="inline-flex rounded-full bg-slate-900/5 p-2 text-slate-900">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-y border-white/[0.05] bg-slate-950 py-20 md:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.12),_transparent_60%)]" />
        <div className="container relative mx-auto max-w-5xl px-4">
          <h2 className="text-center text-3xl font-semibold text-white md:text-4xl">
            The fastest route from a raw link to a polished launch plan
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {workflowStages.map((stage, index) => (
              <div
                key={stage.title}
                className="relative rounded-3xl border border-white/10 bg-white/[0.08] p-8 text-sm text-slate-200 shadow-[0_30px_70px_-35px_rgba(59,130,246,0.55)] transition hover:border-white/25 hover:bg-white/[0.12]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.08] text-sm font-semibold text-white/80">
                  {index + 1}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{stage.title}</h3>
                <p className="mt-3 text-slate-200/80">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 text-slate-900 md:py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-900/70">
                <Palette className="h-3.5 w-3.5" />
                More than dashboards
              </p>
              <h2 className="text-3xl font-semibold md:text-4xl">
                Your agent collaborates, not just calculates.
              </h2>
              <p className="text-base text-slate-600 md:text-lg">
                Ask follow-up questions, co-create assets, and align stakeholders inside a single workspace. The agent explains the why behind every recommendation, so your team can commit with confidence.
              </p>
              <div className="grid gap-6 md:grid-cols-3">
                {differentiators.map((point) => (
                  <div key={point.title} className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                    <h3 className="text-base font-semibold text-slate-900">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">{point.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/15 to-rose-500/20 blur-3xl" />
              <div className="relative rounded-3xl border border-slate-200/70 bg-slate-900 p-8 text-slate-200 shadow-[0_40px_80px_-48px_rgba(15,23,42,0.6)]">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-200/70">
                    Sample exchange
                  </p>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/70">
                    Guided session
                  </span>
                </div>
                <div className="mt-6 space-y-5 text-sm">
                  <div className="rounded-2xl bg-white/[0.08] p-4 leading-relaxed">
                    <p className="font-semibold text-white">Creator</p>
                    <p className="mt-2 text-slate-200/80">
                      “We’re republishing a viral short on TikTok. How do we keep the retention curve tight for YouTube?”
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 leading-relaxed">
                    <p className="font-semibold text-blue-100">Content Agent</p>
                    <p className="mt-2 text-slate-200/80">
                      “Lead with a cropped reaction shot for the hook, then cut to the payoff within 6 seconds. I’ve queued a punchier thumbnail and three title options optimised for curiosity + clarity.”
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-white/70">
                      <span className="rounded-full border border-white/10 px-3 py-1">
                        Thumbnail generated
                      </span>
                      <span className="rounded-full border border-white/10 px-3 py-1">
                        Title variants ready
                      </span>
                      <span className="rounded-full border border-white/10 px-3 py-1">
                        Transcript cached
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="get-started" className="relative overflow-hidden border-t border-white/[0.05] bg-slate-950">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(236,72,153,0.18),_transparent_65%)]" />
        <div className="container relative mx-auto max-w-5xl px-4 py-24 text-center md:py-28">
          <h2 className="text-3xl font-semibold text-white md:text-4xl">
            See how quickly your team can unblock the next big launch.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-200 md:text-lg">
            Start analysing for free, invite collaborators when you’re ready, and upgrade only when you outgrow your plan.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 md:flex-row">
            <a
              href="#"
              className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              Launch the agent
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition hover:text-white"
            >
              Explore pricing
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
