import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import SchematicComponent from "../components/Schematic/SchematicComponent";
import { ArrowRight, CreditCard, ShieldCheck, Users } from "lucide-react";

const highlights = [
  {
    title: "Usage transparency",
    description:
      "Track analysis, transcription, and generation usage in real time so your team never hits unexpected limits.",
    icon: ShieldCheck,
  },
  {
    title: "Flexible billing",
    description:
      "Upgrade, downgrade, or switch to annual plans instantly. Adjust seats as your workflows expand.",
    icon: CreditCard,
  },
  {
    title: "Team-ready controls",
    description:
      "Invite collaborators, set entitlements, and export invoices without contacting support.",
    icon: Users,
  },
];

export default async function ManagePlan() {
  const user = await currentUser();

  if (!user) {
    redirect("/sign-in?redirect_url=/manage-plan");
  }

  return (
    <div className="relative px-4 py-10 sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(236,72,153,0.18),_transparent_65%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'160\' height=\'160\' viewBox=\'0 0 160 160\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath opacity=\'0.04\' d=\'M32 0H0v32h32V0Zm64 0H64v32h32V0Zm32 32h32V0h-32v32ZM32 64H0v32h32V64Zm64 0H64v32h32V64Zm64 0h-32v32h32V64ZM32 128H0v32h32v-32Zm64 0H64v32h32v-32Zm32 0v32h32v-32h-32Z\' fill=\'%23fff\'/%3E%3C/svg%3E')] opacity-[0.12]" />
      <div className="relative mx-auto max-w-5xl">
        <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.06] p-8 text-white shadow-[0_40px_120px_-60px_rgba(59,130,246,0.6)] backdrop-blur-3xl md:p-12">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white/70">
              Control centre
            </span>
            <div className="space-y-4">
              <h1 className="text-3xl font-semibold md:text-4xl">
                Manage your subscription, usage, and team in one place.
              </h1>
              <p className="max-w-2xl text-sm text-white/70 md:text-base">
                Upgrade when you’re ready, keep tabs on AI consumption, and ensure your creators always have the tokens they need. Your workspace updates instantly—no support tickets required.
              </p>
            </div>
            <div className="grid gap-4 text-sm text-white/80 sm:grid-cols-3">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.08] p-5 backdrop-blur-xl transition hover:border-white/20 hover:bg-white/[0.12]"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/70">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-white">{item.title}</h2>
                    <p className="mt-2 text-xs text-white/70">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-[2.5rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_40px_120px_-60px_rgba(59,130,246,0.45)] backdrop-blur-3xl md:p-8">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">Billing & usage dashboard</h2>
              <p className="text-sm text-white/70">
                Brought to you by Schematic. All changes sync instantly to your workspaces.
              </p>
            </div>
            <a
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:border-white/20 hover:text-white"
            >
              Compare plans
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white">
            <SchematicComponent componentId="cmpn_HXXVRxFnPqf" />
          </div>
        </div>
      </div>
    </div>
  );
}