import Link from "next/link";
import { ArrowDownRight, BadgeCheck, Mail, MessageCircle } from "lucide-react";
import Footer from "../components/Footer";

const highlights = [
  {
    title: "Dedicated creative strategist",
    description:
      "Partner with a strategist who understands your formats, voice, and scheduling constraints. We’ll co-create playbooks tailored to your network.",
  },
  {
    title: "Private models & governance",
    description:
      "Deploy isolated models, secure data rooms, and SAML provisioning. You control how intelligence and assets flow across brands and clients.",
  },
  {
    title: "Enterprise-grade analytics",
    description:
      "Access full exports, webhook events, and bespoke reporting so leadership can see how every launch performs.",
  },
];

export default function ContactSalesPage() {
  return (
    <>
      <main className="flex min-h-screen flex-col bg-slate-950 text-slate-50">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.35),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(236,72,153,0.28),_transparent_65%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'160\' height=\'160\' viewBox=\'0 0 160 160\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath opacity=\'0.04\' d=\'M32 0H0v32h32V0Zm64 0H64v32h32V0Zm32 32h32V0h-32v32ZM32 64H0v32h32V64Zm64 0H64v32h32V64Zm64 0h-32v32h32V64ZM32 128H0v32h32v-32Zm64 0H64v32h32v-32Zm32 0v32h32v-32h-32Z\' fill=\'%23fff\'/%3E%3C/svg%3E')] opacity-[0.12]" />
          <div className="container relative mx-auto max-w-4xl px-4 pb-20 pt-28 text-center md:pb-28 md:pt-36">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 backdrop-blur">
              <BadgeCheck className="h-3.5 w-3.5 text-blue-200" />
              Network plan
            </div>
            <h1 className="mt-6 text-4xl font-semibold leading-tight text-white md:text-6xl">
              Let’s tailor Content Agent Studio to your network.
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-200 md:text-xl">
              Share your goals, formats, and team structure. We’ll design a rollout with private models, custom entitlements, and the analytics leadership needs.
            </p>
          </div>
        </section>

        <section className="relative border-b border-white/5 bg-white text-slate-900">
          <div className="container mx-auto max-w-5xl px-4 py-16 md:py-24">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="space-y-6">
                <p className="inline-flex items-center gap-2 rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-900/60">
                  Why teams choose Network
                </p>
                <div className="space-y-4">
                  <h2 className="text-3xl font-semibold md:text-4xl">
                    White-glove partnership for agencies and media franchises.
                  </h2>
                  <p className="text-base text-slate-600 md:text-lg">
                    When you serve multiple brands, speed and compliance matter. We provide private model deployment, secure data handling, and a creative-science team who helps you ship with confidence.
                  </p>
                </div>
                <div className="space-y-4">
                  {highlights.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-3xl border border-slate-200/70 bg-slate-50 p-6 shadow-[0_30px_60px_-40px_rgba(15,23,42,0.4)] transition hover:-translate-y-1 hover:border-slate-900/15 hover:bg-white"
                    >
                      <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                      <p className="mt-2 text-sm text-slate-600">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-center rounded-[2.5rem] border border-slate-200/70 bg-slate-50 p-8 shadow-[0_40px_80px_-48px_rgba(15,23,42,0.45)]">
                <div className="space-y-4 text-sm text-slate-600">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      1. Introduce your team
                    </p>
                    <p>Tell us about your channels, content cadence, and current tooling.</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      2. Audit & blueprint
                    </p>
                    <p>We’ll review your workflow, highlight opportunities, and design a rollout plan.</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      3. Private launch
                    </p>
                    <p>Spin up private models, entitlements, and reporting tailored to each client or brand.</p>
                  </div>
                </div>

                <form className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Full name
                    </label>
                    <input
                      type="text"
                      placeholder="Jane Doe"
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Work email
                    </label>
                    <input
                      type="email"
                      placeholder="you@company.com"
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Company / network
                    </label>
                    <input
                      type="text"
                      placeholder="Agency or production team name"
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                      What should we know?
                    </label>
                    <textarea
                      placeholder="Tell us about your formats, clients, goals, and timelines."
                      className="h-28 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    />
                  </div>
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5 hover:bg-slate-950 hover:shadow-xl"
                  >
                    Request consultation
                    <ArrowDownRight className="h-4 w-4" />
                  </button>
                  <p className="text-xs text-slate-500">
                    Prefer email? Reach us at{" "}
                    <a href="mailto:sales@contentagent.studio" className="font-semibold text-slate-900 underline">
                      sales@contentagent.studio
                    </a>
                    .
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-white/5 bg-slate-950">
          <div className="container mx-auto max-w-5xl px-4 py-16 md:py-24">
            <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.08] p-10 text-center text-white shadow-[0_40px_110px_-60px_rgba(59,130,246,0.6)] backdrop-blur-3xl">
              <h2 className="text-3xl font-semibold md:text-4xl">
                “We treat your creative pipeline as if it were our own.”
              </h2>
              <p className="mt-4 text-base text-white/70 md:text-lg">
                From onboarding to bespoke reporting, our team becomes an extension of yours—ensuring every launch is informed, compliant, and on-brand.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-white/60">
                <span className="rounded-full border border-white/10 px-3 py-1">
                  24/7 strategist access
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1">
                  White-glove migration
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1">
                  Private beta features
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 text-slate-900 md:py-20">
          <div className="container mx-auto max-w-5xl px-4 text-center">
            <div className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-900/70">
              <MessageCircle className="h-3.5 w-3.5" />
              Let’s build together
            </div>
            <h2 className="mt-6 text-3xl font-semibold md:text-4xl">
              Ready to craft the future of your video network?
            </h2>
            <p className="mt-4 text-base text-slate-600 md:text-lg">
              Share your vision and we’ll design a deployment that scales with you—creative excellence, ironclad compliance, and measurable outcomes.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm font-semibold">
              <a
                href="mailto:sales@contentagent.studio"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Email our team
                <Mail className="h-4 w-4" />
              </a>
              <Link href="/case-studies" className="inline-flex items-center gap-2 rounded-full border border-slate-900/15 bg-white px-5 py-3 text-slate-900 transition hover:border-slate-900/30 hover:bg-slate-100">
                Explore case studies
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

