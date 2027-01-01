import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }) {
  return <CopyText value={email} label="Copy email" name="Email" accessibleLabel="Copy email address" />;
}

export function CopyText({ value, label, name, accessibleLabel = label }) {
  const [state, setState] = useState("idle");
  useEffect(() => {
    if (state !== "copied") return;
    const timer = setTimeout(() => setState("idle"), 2400);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    setState("pending");
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("blocked");
    }
  }

  return (
    <div className="p-copy">
      <button type="button" className="p-text-link" onClick={copy}
        disabled={state === "pending"} aria-label={accessibleLabel}>
        {state === "copied" ? <Check size={16} /> : <Copy size={16} />}
        {state === "copied" ? "Copied" : label}
      </button>
      <span aria-live="polite">
        {state === "copied" && <span className="p-visually-hidden">{name} copied.</span>}
        {state === "blocked" && <>Copy manually <input aria-label={name + " to copy"} readOnly
          value={value} onFocus={event => event.target.select()} onClick={event => event.target.select()} /></>}
      </span>
    </div>
  );
}
