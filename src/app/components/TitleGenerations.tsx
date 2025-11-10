"use client";

import { useUser } from "@clerk/nextjs";
import { FeatureFlag } from "@/features/flags";
import { useSchematicEntitlement } from "@schematichq/schematic-react";
import { Copy, Loader2, Sparkles } from "lucide-react";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api.js";
import Usage from "@/components/Usage";
import { toast } from "sonner";
import { FormEvent, useState, useTransition } from "react";
import { titleGeneration } from "@/actions/titleGeneration";

function TitleGenerations({ videoId }: { videoId: string }) {
  const { user } = useUser();
  const titles = useQuery(api.titles.list, { videoId, userId: user?.id ?? "" });
  const [summary, setSummary] = useState("");
  const [considerations, setConsiderations] = useState("");
  const [isPending, startTransition] = useTransition();

  const { value: isTitleGenerationEnabled } = useSchematicEntitlement(
    FeatureFlag.TITLE_GENERATIONS
  );

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  const handleGenerateTitle = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!summary.trim()) {
      toast.error("Provide a short summary so we can craft a title.");
      return;
    }

    startTransition(async () => {
      const result = await titleGeneration(
        videoId,
        summary.trim(),
        considerations.trim()
      );

      if (!result.success) {
        toast.error(result.error ?? "Failed to generate title.");
        return;
      }

      toast.success("New title generated!");
      setSummary("");
      setConsiderations("");
    });
  };

  return (
    <div className="p-4 border border-gray-200 rounded-xl bg-white shadow-sm space-y-4">
      <div className="min-w-52">
        <Usage featureFlag={FeatureFlag.TITLE_GENERATIONS} title="Titles" />
      </div>

      <form
        onSubmit={handleGenerateTitle}
        className="space-y-3 rounded-lg border border-gray-100 bg-gray-50 p-4"
      >
        <div className="space-y-1">
          <label htmlFor="summary" className="text-sm font-medium text-gray-700">
            Video summary
          </label>
          <textarea
            id="summary"
            value={summary}
            onChange={(event) => setSummary(event.target.value)}
            placeholder="What is the video about?"
            className="w-full resize-none rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            rows={3}
            disabled={!isTitleGenerationEnabled || isPending}
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="considerations"
            className="text-sm font-medium text-gray-700"
          >
            Tone or keyword goals (optional)
          </label>
          <input
            id="considerations"
            value={considerations}
            onChange={(event) => setConsiderations(event.target.value)}
            placeholder="Eg. highlight the giveaway, mention AI editing"
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            disabled={!isTitleGenerationEnabled || isPending}
          />
        </div>

        <button
          type="submit"
          disabled={!isTitleGenerationEnabled || isPending}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-400 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Generate title
            </>
          )}
        </button>
      </form>

      <div className="space-y-3 max-h-[240px] overflow-y-auto pr-1">
        {titles?.map((title) => (
          <div
            key={title._id}
            className="group relative rounded-lg border border-gray-100 bg-white/60 p-4 shadow-sm transition hover:border-blue-100 hover:bg-blue-50"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm text-gray-900 leading-relaxed">
                {title.title}
              </p>

              <button
                type="button"
                onClick={() => copyToClipboard(title.title)}
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md p-1.5 hover:bg-blue-100"
                title="Copy to clipboard"
              >
                <Copy className="h-4 w-4 text-blue-600" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {!titles?.length && !!isTitleGenerationEnabled && (
        <div className="mt-2 rounded-lg border-2 border-dashed border-gray-200 px-4 py-6 text-center">
          <p className="text-sm text-gray-500">
            No titles yet. Add a quick summary and generate your first one.
          </p>
        </div>
      )}
    </div>
  );
}

export default TitleGenerations;
