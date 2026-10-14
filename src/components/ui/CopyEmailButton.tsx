"use client";

import { useState } from "react";

const CopyEmailButton = ({ email }: { email: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard can fail on non-HTTPS pages or if permission is denied
    }
  };

  return (
    <button
      onClick={handleCopy}
      aria-label={copied ? "Email copied" : "Copy email address"}
      className="group relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-paragraph transition hover:border-light-blue/50 hover:text-light-blue focus-visible:border-light-blue"
    >
      {copied ? (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 text-green-400"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      )}

      <span
        role="tooltip"
        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-black px-2 py-1 text-xs text-heading opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {copied ? "Copied!" : "Copy email"}
      </span>
    </button>
  );
};

export default CopyEmailButton;
