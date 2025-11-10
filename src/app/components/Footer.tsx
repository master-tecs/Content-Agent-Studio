import Link from "next/link";
import Logo from "@/components/Logo";
import {
  ArrowUpRight,
  Linkedin,
  Mail,
  Twitter,
  Youtube,
} from "lucide-react";

function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-slate-950 text-slate-200">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(236,72,153,0.2),_transparent_60%)]" />
      <div className="container relative mx-auto max-w-6xl px-4 pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-6">
            <Logo className="text-left" />
            <p className="max-w-md text-sm text-slate-300">
              Your creative operations partner—analyse performance, generate assets, and collaborate with an always-on AI agent that respects your craft.
            </p>
            <form className="rounded-3xl border border-white/10 bg-white/[0.08] p-4 shadow-[0_30px_70px_-50px_rgba(59,130,246,0.65)] backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
                Monthly signal report
              </p>
              <p className="mt-1 text-sm text-slate-300">
                Insights, experiments, and workflow tips straight from our creative science team.
              </p>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-full border border-white/10 bg-white/10 py-2 pl-9 pr-3 text-sm text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none focus:ring-0"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Subscribe
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>

          <div className="space-y-4 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/60">
              Product
            </p>
            <div className="flex flex-col gap-2">
              <Link href="/about" className="transition hover:text-white">
                Platform overview
              </Link>
              <Link href="/pricing" className="transition hover:text-white">
                Pricing
              </Link>
              <Link href="/case-studies" className="transition hover:text-white">
                Case studies
              </Link>
              <Link href="/manage-plan" className="transition hover:text-white">
                Manage plan
              </Link>
              <Link href="https://schematic.to" className="transition hover:text-white">
                Documentation
              </Link>
            </div>
          </div>

  <div className="space-y-4 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/60">
              Company
            </p>
            <div className="flex flex-col gap-2">
              <Link href="mailto:support@example.com" className="transition hover:text-white">
                Support
              </Link>
              <Link href="#" className="transition hover:text-white">
                Careers
              </Link>
              <Link href="#" className="transition hover:text-white">
                Legal
              </Link>
            </div>
            <div className="pt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/60">
                Connect
              </p>
              <div className="mt-3 flex items-center gap-3">
                <Link
                  href="#"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/80 transition hover:border-white/20 hover:text-white"
                >
                  <Twitter className="h-4 w-4" />
                </Link>
                <Link
                  href="#"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/80 transition hover:border-white/20 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </Link>
                <Link
                  href="#"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/80 transition hover:border-white/20 hover:text-white"
                >
                  <Youtube className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-white/60">
          © {new Date().getFullYear()} Content Agent. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;

