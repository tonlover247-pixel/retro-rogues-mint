"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center px-4">
      <div className="bg-bg-card pixel-border p-8 max-w-md w-full text-center">
        <div className="font-pixel text-[12px] text-red-500 mb-4">
          ERROR
        </div>
        <div className="font-sans text-[13px] text-white/50 mb-6">
          Something went wrong. Check your connection and try again.
        </div>
        <button onClick={reset} className="pixel-btn py-3 px-8 text-[9px]">
          TRY AGAIN
        </button>
      </div>
    </div>
  );
}
