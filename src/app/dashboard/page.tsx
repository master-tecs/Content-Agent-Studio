import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@clerk/nextjs/server";
import YoutubeVideoForm from "../components/YoutubeVideoForm";
import {
  ArrowRight,
  BarChart3,
  Film,
  Mail,
  MessageCircle,
  Sparkles,
  Wand2,
} from "lucide-react";
import Footer from "../components/Footer";

const shortcuts = [
  {
    title: "Analyse a new video",
    description: "Drop a link and open the intelligence workspace in seconds.",
    href: "#analyse",
    icon: Sparkles,
  },
  {
    title: "Review past analyses",
    description: "Jump back into videos you’ve already benchmarked and cached.",
    href: "/video-history",
    icon: BarChart3,
  },
  {
    title: "Adjust plan & usage",
    description: "Manage entitlements, seats, and billing without leaving the dashboard.",
    href: "/manage-plan",
    icon: Wand2,
  },
];

export default async function DashboardPage() {
  const user = await currentUser();

  if (!user) {
    redirect("/sign-in?redirect_url=/dashboard");
  }

  return (
    <>
      <main className="flex min-h-screen flex-col bg-slate-950 text-slate-50">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.35),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(236,72,153,0.25),_transparent_65%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\\'160\\' height=\\'160\\' viewBox=\\'0 0 160 160\\' fill=\\'none\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cpath opacity=\\'0.04\\' d=\\'M32 0H0v32h32V0Zm64 0H64v32h32V0Zm32 32h32V0h-32v32ZM32 64H0v32h32V64Zm64 0H64v32h32V64Zm64 0h-32v32h32V64ZM32 128H0v32h32v-32Zm64 0H64v32h32v-32Zm32 0v32h32v-32h-32Z\\' fill=\\'%23fff\\'/%3E%3C/svg%3E')] opacity-[0.12]" />
          <div className="container relative mx-auto max-w-5xl px-4 pb-20 pt-28 text-center md:pb-24 md:pt-36">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 backdrop-blur">
              <Film className="h-3.5 w-3.5 text-blue-200" />
              Creator control
            </div>
            <h1 className="mt-6 text-4xl font-semibold leading-tight text-white md:text-6xl">
              Welcome back, {user.firstName ?? "creator"}.
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-200 md:text-xl">
              Launch new analyses, revisit recent work, and manage your workspace—all from one command centre.
            </p>
          </div>
        </section>

        <section id="analyse" className="relative border-b border-white/5 bg-white text-slate-900">
          <div className="container mx-auto max-w-5xl px-4 py-16 md:py-20">
            <div className="rounded-[2.5rem] border border-slate-200/70 bg-slate-50 p-8 shadow-[0_40px_80px_-48px_rgba(15,23,42,0.45)] md:p-12">
              <div className="grid gap-10 md:grid-cols-[1.05fr_0.95fr] md:items-center">
                <div className="space-y-4">
                  <p className="inline-flex items-center gap-2 rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-900/60">
                    Drop a link
                  </p>
                  <h2 className="text-3xl font-semibold md:text-4xl">
                    Spin up a new analysis in seconds.
                  </h2>
                  <p className="text-base text-slate-600 md:text-lg">
                    Paste any YouTube URL and we’ll create a workspace with transcripts, retention insights, and AI assets ready to go.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="rounded-full border border-slate-200/70 px-3 py-1">
                      Cached transcripts
                    </span>
                    <span className="rounded-full border border-slate-200/70 px-3 py-1">
                      Thumbnail + title ideation
                    </span>
                    <span className="rounded-full border border-slate-200/70 px-3 py-1">
                      Agent-powered insights
                    </span>
                  </div>
                </div>
                <div className="rounded-[2rem] border border-slate-200/70 bg-white p-6 shadow-lg shadow-slate-900/10">
                  <YoutubeVideoForm />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-white/5 bg-slate-950">
          <div className="container mx-auto max-w-5xl px-4 py-16 md:py-20">
            <div className="grid gap-6 md:grid-cols-3">
              {shortcuts.map((shortcut) => (
                <Link
                  key={shortcut.title}
                  href={shortcut.href}
                  className="group flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.08] p-6 text-sm text-white/80 shadow-[0_30px_70px_-45px_rgba(59,130,246,0.55)] transition hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.12]"
                >
                  <shortcut.icon className="h-5 w-5 text-blue-200" />
                  <div>
                    <h3 className="text-base font-semibold text-white">{shortcut.title}</h3>
                    <p className="mt-2 text-xs text-white/70">{shortcut.description}</p>
                  </div>
                  <span className="mt-auto inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-white/60 opacity-0 transition group-hover:opacity-100">
                    Open
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/5 bg-white text-slate-900">
          <div className="container mx-auto max-w-5xl px-4 py-16 md:py-24">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-4">
                <p className="inline-flex items-center gap-2 rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-900/60">
                  Recent analyses
                </p>
                <h2 className="text-3xl font-semibold md:text-4xl">
                  Pick up where you left off.
                </h2>
                <p className="text-base text-slate-600 md:text-lg">
                  Videos you’ve analysed live here—cached transcripts, thumbnail variants, and agent conversations stay by your side for quick hand-offs.
                </p>
                <Link
                  href="/video-history"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-900/15 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-900/30 hover:bg-slate-100"
                >
                  View history
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-200/70 bg-slate-50 p-6 shadow-[0_30px_70px_-40px_rgba(15,23,42,0.35)]">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <span>Workspace highlights</span>
                  <Link href="/video-history" className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900">
                    See all
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
                <div className="space-y-3 text-sm text-slate-600">
                  <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                    <p className="text-xs uppercase tracking-wide text-slate-500">Latest</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      Morning Routine Vlog · Retention up 27%
                    </p>
                    <Link href="/video/sample-video-id/analysis" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                      Open analysis
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                    <p className="text-xs uppercase tracking-wide text-slate-500">Ready to revisit</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      Product Launch Teaser · Thumbnail variants cached
                    </p>
                    <Link href="/video/teaser-launch/analysis" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                      Open analysis
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                    <p className="text-xs uppercase tracking-wide text-slate-500">Agent follow-up</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      Campaign Breakdown Q&A · Transcript cached
                    </p>
                    <Link href="/video/campaign-breakdown/analysis" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                      Resume chat
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-16 text-slate-200 md:py-20">
          <div className="container mx-auto max-w-5xl px-4 text-center">
            <div className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/70 backdrop-blur">
              <MessageCircle className="h-3.5 w-3.5 text-rose-200" />
              Need anything?
            </div>
            <h2 className="mt-6 text-3xl font-semibold md:text-4xl">
              The creative science team is on standby.
            </h2>
            <p className="mt-4 text-base text-white/70 md:text-lg">
              Reach out for workflow audits, onboarding help, or private beta access—we’ll make sure you’re shipping at full speed.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm font-semibold">
              <Link
                href="mailto:support@contentagent.studio"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-slate-900 shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Email support
                <Mail className="h-4 w-4" />
              </Link>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-5 py-3 text-white/80 transition hover:border-white/20 hover:text-white"
              >
                Explore case studies
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

