"use server";

import { getVideoIdFromUrl } from "@/lib/getVideoIdFromUrl";
import { redirect } from "next/navigation";
// import getVideoIdFromUrl from "@/lib/youtube/getVideoIdFromUrl"; // Ensure correct import path

export async function analyseYoutubeVideo(formData: FormData) {
  const url = formData.get("url")?.toString();
  
  if (!url) return; // Fix condition to properly handle missing URLs

//   const videoId = getVideoIdFromUrl(url);
  const videoId = getVideoIdFromUrl(url);
  
  console.log("Video ID:", videoId);
  if (!videoId) return; // Ensure video ID is valid before proceeding

  // Redirect to the analysis page
  redirect(`/video/${videoId}/analysis`);
}
