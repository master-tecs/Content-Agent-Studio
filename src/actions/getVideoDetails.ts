"use server";

import { VideoDetails } from "@/types/types";
import { Innertube } from "youtubei.js";

const youtube = await Innertube.create({
  lang: "en",
  location: "US",
  retrieve_player: false,
});

function formatCount(value?: number | bigint): string {
  if (value === undefined) return "0";
  try {
    return Number(value).toLocaleString();
  } catch {
    return value.toString();
  }
}

export async function getVideoDetails(
  videoId: string
): Promise<VideoDetails | null> {
  if (!videoId) {
    return null;
  }

  try {
    const info = await youtube.getInfo(videoId);
    const { basic_info, channel } = info;

    const thumbnails = basic_info?.thumbnail ?? [];
    const bestThumbnail =
      thumbnails[thumbnails.length - 1]?.url ?? thumbnails[0]?.url ?? "";

    const channelAvatars = channel?.metadata?.avatar ?? [];
    const channelThumbnail =
      channelAvatars[channelAvatars.length - 1]?.url ??
      channelAvatars[0]?.url ??
      "";

    const publishedAt =
      basic_info?.publish_date ??
      basic_info?.upload_date ??
      basic_info?.release_date ??
      new Date().toISOString();

    return {
      title: basic_info?.title ?? "Unknown title",
      views: formatCount(info.engagement_stats?.view_count),
      likes: formatCount(info.engagement_stats?.like_count),
      comments: formatCount(info.engagement_stats?.comment_count),
      thumbnail: bestThumbnail,
      publishedAt: new Date(publishedAt).toISOString(),
      channel: {
        title: basic_info?.author ?? "Unknown channel",
        thumbnail: channelThumbnail,
        subscribers:
          channel?.metadata?.subscriber_count_text ?? "Subscribers hidden",
      },
    };
  } catch (error) {
    console.error("Error fetching video details:", error);
    return null;
  }
}

