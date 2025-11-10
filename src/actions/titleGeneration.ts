"use server";

import { FeatureFlag, featureFlagEvents } from "@/features/flags";
import { checkFeatureUsageLimit } from "@/lib/checkFeatureUsageLimit";
import { getConvexClient } from "@/lib/convex";
import { client as schematicClient } from "@/lib/schematic";
import { currentUser } from "@clerk/nextjs/server";
import OpenAI from "openai";
import { api } from "../../convex/_generated/api";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

interface TitleGenerationParams {
  videoId: string;
  videoSummary: string;
  considerations?: string;
}

export async function titleGeneration(
  videoId: string,
  videoSummary: string,
  considerations = ""
): Promise<{ success: boolean; title?: string; error?: string }> {
  if (!videoId || !videoSummary) {
    return {
      success: false,
      error: "Video summary is required to generate a title.",
    };
  }

  const user = await currentUser();

  if (!user?.id) {
    return {
      success: false,
      error: "User not found",
    };
  }

  const usageCheck = await checkFeatureUsageLimit(
    user.id,
    featureFlagEvents[FeatureFlag.TITLE_GENERATIONS].event
  );

  if (!usageCheck.success) {
    return {
      success: false,
      error: usageCheck.error,
    };
  }

  try {
    const prompt = `
You are an expert YouTube strategist. Craft a single, high-performing video title.

Context:
- Video summary: ${videoSummary}
- Additional considerations: ${considerations || "None"}

Constraints:
- Maximum 60 characters.
- Make it compelling, with a clear hook.
- Avoid clickbait phrasing.
- Return only the title text without quotes or explanations.
      `.trim();

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You create captivating YouTube titles that balance clarity and curiosity.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.6,
      max_tokens: 100,
    });

    const generatedTitle = response.choices[0]?.message?.content?.trim();

    if (!generatedTitle) {
      return {
        success: false,
        error: "Failed to generate a title. Please try again.",
      };
    }

    const convex = getConvexClient();
    await convex.mutation(api.titles.generate, {
      videoId,
      userId: user.id,
      title: generatedTitle,
    });

    await schematicClient.track({
      event: featureFlagEvents[FeatureFlag.TITLE_GENERATIONS].event,
      company: {
        id: user.id,
      },
      user: {
        id: user.id,
      },
    });

    return {
      success: true,
      title: generatedTitle,
    };
  } catch (error) {
    console.error("Error generating title:", error);
    return {
      success: false,
      error: "Unexpected error generating title.",
    };
  }
}

