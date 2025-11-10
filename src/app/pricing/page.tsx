import { ArrowRight, Check, HeadphonesIcon, Sparkles, Zap } from "lucide-react";
import Link from "next/link";
import Footer from "../components/Footer";
import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";

const plans = [
  {
    name: "Creator",
    price: "$0",
    cadence: "per month",
    highlight: "Validate ideas without leaving the agent workspace.",
    features: [
      "5 analyses / month",
      "5 auto transcripts / month",
      "Thumbnail + title generations (limited)",
      "AI agent suggestions (read-only replies)",
    ],
    cta: "Launch for free",
    popular: false,
  },
  {
    name: "Studio",
    price: "$149",
    cadence: "per month • 7-day trial",
    highlight: "All-access intelligence with collaboration baked in.",
    features: [
      "Unlimited analyses & transcripts",
      "Advanced retention diagnostics",
      "Brand voice tuning for the agent",
      "Team seats, shared libraries, approvals",
      "Usage-based billing for AI assets",
    ],
    cta: "Start 7-day trial",
    popular: true,
  },
  {
    name: "Network",
    price: "$599",
    cadence: "per month",
    highlight: "Enterprise rollout with private models and controls.",
    features: [
      "Dedicated creative strategist",
      "Private models & secure data rooms",
      "SAML & advanced entitlements",
      "White-labeled client workspaces",
      "Full analytics exports & webhook access",
    ],
    cta: "Talk to sales",
    href: "/contact-sales",
    popular: false,
  },
];

const baseButtonClasses = (
  isPopular: boolean,
) =>
  [
    "mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition",
    isPopular
      ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30 hover:-translate-y-0.5 hover:shadow-xl"
      : "border border-slate-900/15 bg-white text-slate-900 hover:border-slate-900/30 hover:bg-slate-100",
  ].join(" ");

const faqs = [
  {
    question: "Can I switch plans at any time?",
    answer:
      "Yes. Upgrades happen instantly, and downgrades take effect at the next billing cycle. All your analyses and generated assets remain intact.",
  },
  {
    question: "Do you charge for AI generations separately?",
    answer:
      "Creator tier includes a limited number of thumbnail, title, and script generations each month. Studio and Network plans track usage automatically via schematic entitlements, so you only pay for what you use.",
  },
  {
    question: "How secure is my video data?",
    answer:
      "We store transcripts, thumbnails, and metadata in Convex with access controls. Network plans unlock dedicated infrastructure, audit trails, and SSO enforcement.",
  },
  {
    question: "Is onboarding supported?",
    answer:
      "Studio customers get a live onboarding call and workflow setup. Network plans include ongoing strategic sessions with our creative science team.",
  },
];

export default function PricingPage() {
  return (
    <>
      <main className="flex min-h-screen flex-col bg-slate-950 text-slate-50">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.32),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(236,72,153,0.28),_transparent_65%)]" />
          <div className="container relative mx-auto max-w-5xl px-4 pb-20 pt-28 text-center md:pb-24 md:pt-36">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white/70 backdrop-blur">
              <Zap className="h-4 w-4 text-blue-200" />
              Pricing built for momentum
            </div>
            <h1 className="mt-6 text-4xl font-semibold leading-tight text-white md:text-6xl">
              Scale from first upload to multi-channel domination.
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-200 md:text-xl">
              Choose the plan that matches your creative velocity. We align pricing to value: more intelligence, more automation, and more support as your team grows.
            </p>
          </div>
        </section>

        <section className="relative border-y border-white/5 bg-white text-slate-900">
          <div className="container mx-auto max-w-6xl px-4 py-16 md:py-20">
            <div className="grid gap-6 md:grid-cols-3">
              {plans.map((plan) => {
                const buttonClasses = baseButtonClasses(plan.popular ?? false);
                const targetHref = plan.href ?? "/manage-plan";

                return (
                  <div
                    key={plan.name}
                    className={[
                      "flex h-full flex-col rounded-3xl border border-slate-200/70 bg-slate-50 p-8 shadow-[0_40px_80px_-48px_rgba(15,23,42,0.45)] transition hover:-translate-y-1 hover:shadow-xl",
                      plan.popular ? "border-transparent bg-gradient-to-br from-blue-600/10 via-white to-rose-500/10" : "",
                    ].join(" ")}
                  >
                    {plan.popular && (
                      <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-blue-600/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-600">
                        <Sparkles className="h-3.5 w-3.5" />
                        Most loved
                      </span>
                    )}
                    <h2 className="text-2xl font-semibold text-slate-900">{plan.name}</h2>
                    <p className="mt-2 text-sm text-slate-600">{plan.highlight}</p>
                    <div className="mt-6 flex items-baseline gap-2">
                      <span className="text-4xl font-semibold text-slate-900">{plan.price}</span>
                      <span className="text-sm text-slate-500">{plan.cadence}</span>
                    </div>
                    <ul className="mt-8 flex flex-1 flex-col gap-3 text-sm text-slate-600">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 leading-relaxed">
                          <Check className="mt-1 h-4 w-4 text-blue-500" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <SignedOut>
                        {plan.href ? (
                          <Link href={targetHref} className={buttonClasses}>
                            {plan.cta}
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        ) : (
                          <SignInButton mode="modal" redirectUrl="/manage-plan">
                            <button type="button" className={buttonClasses}>
                              {plan.cta}
                              <ArrowRight className="h-4 w-4" />
                            </button>
                          </SignInButton>
                        )}
                      </SignedOut>
                      <SignedIn>
                        <Link href={targetHref} className={buttonClasses}>
                          {plan.cta}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </SignedIn>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-b border-white/5 bg-slate-950">
          <div className="container mx-auto max-w-6xl px-4 py-20 md:py-24">
            <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-start">
              <div className="space-y-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/60">
                  <HeadphonesIcon className="h-3.5 w-3.5" />
                  Compare plans
                </span>
                <h2 className="text-3xl font-semibold text-white md:text-4xl">
                  Everything you need, without the enterprise waitlist.
                </h2>
                <p className="text-base text-slate-200/80">
                  From instant onboarding to private deployments, we’ve designed our plans so you can move as quickly as your content schedule demands.
                </p>
              </div>
              <dl className="space-y-6">
                {faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-3xl border border-white/10 bg-white/[0.07] p-6 text-sm text-slate-200 shadow-[0_30px_60px_-55px_rgba(59,130,246,0.55)] transition hover:border-white/20 hover:bg-white/[0.1]"
                  >
                    <dt className="text-base font-semibold text-white">{faq.question}</dt>
                    <dd className="mt-2 text-slate-200/80">{faq.answer}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

