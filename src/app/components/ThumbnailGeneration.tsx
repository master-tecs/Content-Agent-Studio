"use client";

import { useUser } from "@clerk/nextjs";
import { FeatureFlag } from "@/features/flags";
import Image from "next/image";
import { useQuery } from "convex/react";
import Usage from "@/components/Usage";
import { api } from "../../../convex/_generated/api";
import { FormEvent, useState, useTransition } from "react";
import { dalleImageGeneration } from "@/actions/dalleImageGeneration";
import { toast } from "sonner";
import { Loader2, Sparkles } from "lucide-react";

function ThumbnailGeneration({ videoId }: { videoId: string }) {
  const { user } = useUser();
  const [prompt, setPrompt] = useState("");
  const [isPending, startTransition] = useTransition();

  const images = useQuery(api.images.getImages, {
    videoId,
    userId: user?.id ?? "",
  });

  const handleGenerateThumbnail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!prompt.trim()) {
      toast.error("Describe the thumbnail you want before generating.");
      return;
    }

    startTransition(async () => {
      try {
        await dalleImageGeneration(prompt.trim(), videoId);
        toast.success("Thumbnail requested! It will appear once ready.");
        setPrompt("");
      } catch (error) {
        console.error(error);
        toast.error("Unable to generate thumbnail. Please try again.");
      }
    });
  };

  return (
    <div className="flex flex-col gap-4 rounded-xl border p-4">
      <div className="min-w-52">
        <Usage
          featureFlag={FeatureFlag.IMAGE_GENERATION}
          title="Thumbnail Generation"
        />
      </div>

      <form
        onSubmit={handleGenerateThumbnail}
        className="space-y-3 rounded-lg border border-gray-100 bg-gray-50 p-4"
      >
        <label className="text-sm font-medium text-gray-700" htmlFor="thumbnailPrompt">
          Describe the thumbnail you need
        </label>
        <textarea
          id="thumbnailPrompt"
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Eg. Creator pointing at analytics chart with neon text ‘AI growth hacks’"
          className="w-full resize-none rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          rows={3}
          disabled={isPending}
        />

        <button
          type="submit"
          disabled={isPending}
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
              Generate thumbnail
            </>
          )}
        </button>
      </form>

      <div className={`flex overflow-x-auto gap-4 ${images?.length ? "pt-2" : ""}`}>
        {images?.map(
          (image) =>
            image.url && (
              <div
                key={image._id}
                className="flex-none h-[110px] w-[200px] overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm"
              >
                <Image
                  src={image?.url || "/placeholder-avatar.png"}
                  alt="Generated Image"
                  width={200}
                  height={200}
                  className="h-full w-full object-cover"
                />
              </div>
            )
        )}
      </div>

      {!images?.length && (
        <div className="mt-2 rounded-lg border-2 border-dashed border-gray-200 px-4 py-6 text-center">
          <p className="text-sm text-gray-500">
            No thumbnails yet. Share a creative direction to generate one.
          </p>
        </div>
      )}
    </div>
  );
}

export default ThumbnailGeneration;