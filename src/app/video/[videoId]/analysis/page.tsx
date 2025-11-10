"use client";

import YoutubeVideoDetails from "@/app/components/YoutubeVideoDetails";
import ThumbnailGeneration from "@/app/components/ThumbnailGeneration";
import Usage from "@/components/Usage";
import { FeatureFlag } from "@/features/flags";
import { useUser } from "@clerk/nextjs";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import AiAgentChat from "@/app/components/AiAgentChat";
import TitleGenerations from "@/app/components/TitleGenerations";
import Transcription from "@/app/components/Transcription";
import { Doc } from "../../../../../convex/_generated/dataModel";
import { createOrGetVideo } from "@/actions/createOrGetVideo";
import { ArrowRight, LineChart, Sparkles, Wand2 } from "lucide-react";

function AnalysisPage() {
  const params = useParams<{ videoId: string }>();
  const { videoId } = params;
  const { user } = useUser();
  const [video, setVideo] = useState<Doc<"videos"> | null | undefined>(
    undefined
  );

  useEffect(() => {
    if (!user?.id) return;

    const fetchVideo = async () => {
      // Analyse the video (add video to db here)
      const response = await createOrGetVideo(videoId as string, user.id);
      if (!response.success) {
        // toast.error("Error creating or getting video", {
        //   description: response.error,
        //   duration: 10000,
        // });
      } else {
        setVideo(response.data!);
      }
    };

    fetchVideo();
  }, [videoId, user]);

  const isLoading = video === undefined;
  const isFirstAnalysis = video === null;

  const AnalysisStatusBadge = () => {
    if (isLoading) {
      return (
        <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-medium text-white/70">
          <span className="h-2 w-2 animate-pulse rounded-full bg-white/60" />
          Preparing workspace…
        </div>
      );
    }

    if (isFirstAnalysis) {
      return (
        <div className="inline-flex items-center gap-3 rounded-full border border-amber-400/40 bg-amber-500/15 px-4 py-2 text-xs font-medium text-amber-100">
          <span className="h-2 w-2 animate-pulse rounded-full bg-amber-200" />
          First-time analysis · 1 token in use
        </div>
      );
    }

    return (
      <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 text-xs font-medium text-emerald-100">
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-200" />
        Cached intelligence · No additional tokens required
      </div>
    );
  };

  return (
    <div className="relative px-4 py-8 sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(236,72,153,0.16),_transparent_65%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'160\' height=\'160\' viewBox=\'0 0 160 160\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath opacity=\'0.04\' d=\'M32 0H0v32h32V0Zm64 0H64v32h32V0Zm32 32h32V0h-32v32ZM32 64H0v32h32V64Zm64 0H64v32h32V64Zm64 0h-32v32h32V64ZM32 128H0v32h32v-32Zm64 0H64v32h32v-32Zm32 0v32h32v-32h-32Z\' fill=\'%23fff\'/%3E%3C/svg%3E')] opacity-[0.12]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_40px_120px_-60px_rgba(59,130,246,0.6)] backdrop-blur-3xl md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-4">
              <AnalysisStatusBadge />
              <div className="space-y-3">
                <h1 className="text-2xl font-semibold text-white md:text-3xl">
                  Intelligence hub for <span className="text-white/70">Video ID</span> ·{" "}
                  <span className="bg-gradient-to-r from-blue-200 via-rose-100 to-amber-100 bg-clip-text text-transparent">
                    {videoId}
                  </span>
                </h1>
                <p className="max-w-2xl text-sm text-white/70 md:text-base">
                  Deep-dive into retention, generate on-brand assets, and collaborate with your AI agent—all inside a single, performance-aware workspace.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-medium text-white/70">
                  <LineChart className="h-4 w-4 text-blue-200" />
                  Benchmark against best-in-class videos
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-medium text-white/70">
                  <Sparkles className="h-4 w-4 text-rose-200" />
                  Thumbnail, title, and script generation on tap
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-medium text-white/70">
                  <Wand2 className="h-4 w-4 text-amber-200" />
                  Agent chat stays context-aware end-to-end
                </div>
              </div>
            </div>
            <div className="flex w-full flex-col gap-3 rounded-3xl border border-white/10 bg-white/[0.08] p-6 text-sm text-white/80 shadow-lg shadow-blue-500/20 sm:w-auto">
              <p className="text-xs uppercase tracking-wide text-white/60">
                Quick actions
              </p>
              <button className="inline-flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left font-medium text-white transition hover:border-white/20 hover:bg-white/10">
                Generate shot list
                <ArrowRight className="h-4 w-4 text-white/60" />
              </button>
              <button className="inline-flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left font-medium text-white transition hover:border-white/20 hover:bg-white/10">
                Summarise insights
                <ArrowRight className="h-4 w-4 text-white/60" />
              </button>
              <button className="inline-flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left font-medium text-white transition hover:border-white/20 hover:bg-white/10">
                Share results
                <ArrowRight className="h-4 w-4 text-white/60" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-lg shadow-blue-500/20 backdrop-blur-2xl">
              <Usage featureFlag={FeatureFlag.ANALYSE_VIDEO} title="Analyse Video" />
            </div>

            <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-lg shadow-blue-500/20 backdrop-blur-2xl">
              <YoutubeVideoDetails videoId={videoId} />
            </div>

            <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-lg shadow-blue-500/20 backdrop-blur-2xl">
              <h2 className="text-lg font-semibold text-white">Creative assets</h2>
              <ThumbnailGeneration videoId={videoId} />
              <TitleGenerations videoId={videoId} />
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-lg shadow-blue-500/20 backdrop-blur-2xl">
              <h2 className="mb-4 text-lg font-semibold text-white">Transcription</h2>
              <Transcription videoId={videoId} />
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.07] p-6 shadow-[0_40px_100px_-60px_rgba(59,130,246,0.6)] backdrop-blur-2xl">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">Collaborate with your agent</h2>
                <Sparkles className="h-5 w-5 text-rose-200" />
              </div>
              <div className="h-[580px] md:h-[calc(100vh-12rem)]">
                <AiAgentChat videoId={videoId} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalysisPage;