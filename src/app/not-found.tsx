import Link from "next/link";
import { ArrowLeft, Compass, Sparkles } from "lucide-react";

const suggestions = [
  {
    title: "Visit the homepage",
    description: "See the full tour of Content Agent Studio and launch your first analysis.",
    href: "/",
  },
  {
    title: "Explore pricing",
    description: "Compare plans, entitlements, and find the right fit for your team.",
    href: "/pricing",
  },
  {
    title: "Read case studies",
    description: "Learn how leading creators ship faster with our intelligence layer.",
    href: "/case-studies",
  },
];

export default function NotFound() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(236,72,153,0.22),_transparent_65%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'160\' height=\'160\' viewBox=\'0 0 160 160\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath opacity=\'0.04\' d=\'M32 0H0v32h32V0Zm64 0H64v32h32V0Zm32 32h32V0h-32v32ZM32 64H0v32h32V64Zm64 0H64v32h32V64Zm64 0h-32v32h32V64ZM32 128H0v32h32v-32Zm64 0H64v32h32v-32Zm32 0v32h32v-32h-32Z\' fill=\'%23fff\'/%3E%3C/svg%3E')] opacity-[0.12]" />

      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-16 text-slate-200 sm:px-6 lg:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 transition hover:border-white/20 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to homepage
        </Link>

        <div className="mt-14 flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
              <Sparkles className="h-3.5 w-3.5 text-indigo-200" />
              404 · Page missing
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
                The page you were looking for has moved, or never existed.
              </h1>
              <p className="max-w-xl text-sm text-white/70 md:text-base">
                Don’t worry—we’ve captured the signal you need. Use the shortcuts below to get back on track and continue building with Content Agent Studio.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                View pricing
                <Compass className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/80 transition hover:border-white/20 hover:text-white"
              >
                Learn about the platform
              </Link>
            </div>
          </div>

          <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/[0.08] p-6 shadow-[0_40px_120px_-60px_rgba(59,130,246,0.6)] backdrop-blur-3xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/60">
              Quick routes
            </p>
            <div className="mt-4 space-y-3">
              {suggestions.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition hover:border-white/25 hover:bg-white/10"
                >
                  <span className="text-sm font-semibold text-white">{item.title}</span>
                  <span className="text-xs text-white/70">{item.description}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

