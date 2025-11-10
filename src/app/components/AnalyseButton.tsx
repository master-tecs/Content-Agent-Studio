"use client";

import { useFormStatus } from "react-dom";

export default function AnalyseButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="cursor-pointer px-6 py-2 text-white bg-gradient-to-b from-blue-600 to-blue-400 
                 rounded-lg shadow-[0_0_8px_4px_rgba(59,130,246,0.5)]
                 hover:shadow-[0_0_8px_4px_rgba(59,130,246,0.7)]
                 focus:outline-none focus:ring-2 focus:ring-blue-500 
                 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed 
                 transition-all duration-200 font-medium"
    >
      {pending ? "Analyzing..." : "Analyze"}
    </button>
  );
}