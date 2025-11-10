import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@clerk/nextjs/server";
import Footer from "../components/Footer";
import { ArrowRight, Clock, Film, FolderOpen, MessagesSquare } from "lucide-react";
import { api } from "@convex/_generated/api";
import type { Doc } from "@convex/_generated/dataModel";
import { getConvexClient } from "@/lib/convex";

const emptyStates = [
  {
    title: "Analyse something new",
    description: "Drop a link from your dashboard and we’ll populate this list automatically.",
    href: "/dashboard#analyse",
  },
  {
    title: "Read a case study",
    description: "See how other teams use Content Agent Studio to accelerate production.",
    href: "/case-studies",
  },
  {
    title: "Talk to our team",
    description: "Need help rolling out across a network? Our creative strategists are ready.",
    href: "/contact-sales",
  },
];

export default async function VideoHistoryPage() {
  const user = await currentUser();

  if (!user) {
    redirect("/sign-in?redirect_url=/video-history");
  }

  const convex = getConvexClient();
  const videos = await convex.query(api.videos.getVideosByUser, {
    userId: user.id,
  });

  return (
    <>
      <main className="flex min-h-screen flex-col bg-slate-950 text-slate-50">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.32),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(236,72,153,0.25),_transparent_65%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\\'160\\' height=\\'160\\' viewBox=\\'0 0 160 160\\' fill=\\'none\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cpath opacity=\\'0.04\\' d=\\'M32 0H0v32h32V0Zm64 0H64v32h32V0Zm32 32h32V0h-32v32ZM32 64H0v32h32V64Zm64 0H64v32h32V64Zm64 0h-32v32h32V64ZM32 128H0v32h32v-32Zm64 0H64v32h32v-32Zm32 0v32h32v-32h-32Z\\' fill=\\'%23fff\\'/%3E%3C/svg%3E')] opacity-[0.12]" />
          <div className="container relative mx-auto max-w-5xl px-4 pb-20 pt-28 text-center md:pb-24 md:pt-36">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 backdrop-blur">
              <FolderOpen className="h-3.5 w-3.5 text-blue-200" />
              Video history
            </div>
            <h1 className="mt-6 text-4xl font-semibold leading-tight text-white md:text-6xl">
              Everything you’ve analysed, in one timeline.
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-200 md:text-xl">
              Revisit cached transcripts, pick up ongoing agent conversations, and relaunch creative assets without starting from scratch.
            </p>
          </div>
        </section>

        <section className="relative border-b border-white/5 bg-white text-slate-900">
          <div className="container mx-auto max-w-5xl px-4 py-16 md:py-24">
            {videos.length === 0 ? (
              <div className="rounded-[2.5rem] border border-slate-200/70 bg-slate-50 p-10 text-center shadow-[0_40px_80px_-48px_rgba(15,23,42,0.45)]">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400">
                  <Film className="h-7 w-7" />
                </div>
                <h2 className="mt-6 text-3xl font-semibold text-slate-900">No analyses yet</h2>
                <p className="mt-3 text-sm text-slate-600">
                  Launch your first video from the dashboard. We’ll keep a running history here for fast rediscovery and collaboration.
                </p>
                <div className="mt-8 grid gap-3 text-sm text-slate-600 md:grid-cols-3">
                  {emptyStates.map((state) => (
                    <Link
                      key={state.title}
                      href={state.href}
                      className="rounded-3xl border border-slate-200 bg-white px-4 py-3 transition hover:-translate-y-1 hover:border-slate-900/20 hover:bg-slate-100"
                    >
                      <p className="font-semibold text-slate-900">{state.title}</p>
                      <p className="mt-1 text-xs">{state.description}</p>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {videos.map((video: Doc<"videos">) => (
                  <div
                    key={video._id}
                    className="flex flex-col gap-4 rounded-3xl border border-slate-200/70 bg-slate-50 p-6 shadow-[0_30px_70px_-40px_rgba(15,23,42,0.35)] transition hover:-translate-y-1 hover:border-slate-900/15 hover:bg-white"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-xs uppercase tracking-wide text-slate-500">Video ID</p>
                        <p className="text-lg font-semibold text-slate-900">{video.videoId}</p>
                      </div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-500">
                        <Clock className="h-3.5 w-3.5" />
                        {new Date(video._creationTime).toLocaleString()}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                      <span className="rounded-full border border-slate-200 px-3 py-1">
                        Transcript cached once
                      </span>
                      <span className="rounded-full border border-slate-200 px-3 py-1">
                        Thumbnail variants ready
                      </span>
                      <span className="rounded-full border border-slate-200 px-3 py-1">
                        Agent chat saved
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
                      <Link
                        href={`/video/${video.videoId}/analysis`}
                        className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5 hover:shadow-xl"
                      >
                        Open analysis
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href={`/video/${video.videoId}/analysis#agent`}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-900/15 bg-white px-4 py-2 text-slate-900 transition hover:border-slate-900/30 hover:bg-slate-100"
                      >
                        Resume agent chat
                        <MessagesSquare className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

