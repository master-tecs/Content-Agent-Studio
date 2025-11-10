"use client";

import { ClerkProvider, useAuth } from "@clerk/nextjs";
import { ReactNode } from "react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { ConvexReactClient } from "convex/react";

const convexUrl = (() => {
  if (typeof process !== "undefined" && "env" in process) {
    // @ts-ignore - Node's process typings aren't available in the browser bundle.
    return process.env.NEXT_PUBLIC_CONVEX_URL as string | undefined;
  }
  return undefined;
})();

if (!convexUrl) {
  throw new Error("NEXT_PUBLIC_CONVEX_URL is not set");
}

export const convex = new ConvexReactClient(convexUrl);

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  return (
    <ClerkProvider afterSignOutUrl="/">
      <ConvexProviderWithClerk useAuth={useAuth} client={convex}>
        {children}
      </ConvexProviderWithClerk>
    </ClerkProvider>
  );
}
