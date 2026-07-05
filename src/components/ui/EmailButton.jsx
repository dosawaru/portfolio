import { useState } from "react";

export default function EmailButton() {
  const [copied, setCopied] = useState(false);
  const email = "dosawaru@gmail.com";

  // Fallback for browsers without the clipboard API: copy from a hidden textarea
  const fallbackCopy = (text) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      document.body.removeChild(ta);
      return true;
    } catch (e) {
      document.body.removeChild(ta);
      return false;
    }
  };

  // Copy the email, then show the "Copied" tooltip for 2 seconds
  const handleCopy = async () => {
    let ok = false;
    if (navigator?.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(email);
        ok = true;
      } catch (e) {
        ok = fallbackCopy(email);
      }
    } else {
      ok = fallbackCopy(email);
    }

    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="hover-grow relative flex h-11 w-11 cursor-none items-center justify-center rounded bg-transparent text-secondary-600"
      aria-label={`Copy ${email} to clipboard`}
      title="Copy email"
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.89 2 1.99 2H20c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
      </svg>

      <span
        className={`pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 rounded bg-secondary-700 px-2 py-1 text-xs text-white transition-opacity duration-150 ${
          copied ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden={!copied}
      >
        Copied
      </span>

      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Email copied to clipboard" : ""}
      </span>
    </button>
  );
}
