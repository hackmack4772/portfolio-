import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }) {
  const [state, setState] = useState("idle");
  useEffect(() => {
    if (state !== "copied") return;
    const timer = setTimeout(() => setState("idle"), 2400);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    setState("pending");
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("blocked");
    }
  }

  return (
    <div className="p-copy">
      <button type="button" className="p-text-link" onClick={copy}
        disabled={state === "pending"} aria-label="Copy email address">
        {state === "copied" ? <Check size={16} /> : <Copy size={16} />}
        {state === "copied" ? "Copied" : "Copy email"}
      </button>
      <span aria-live="polite">
        {state === "copied" && <span className="p-visually-hidden">Email address copied.</span>}
        {state === "blocked" && <>Copy manually <input aria-label="Email to copy" readOnly
          value={email} onFocus={event => event.target.select()} onClick={event => event.target.select()} /></>}
      </span>
    </div>
  );
}
