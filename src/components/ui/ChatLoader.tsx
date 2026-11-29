"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ChatWidget = dynamic(() => import("@/components/ui/ChatWidget"), { ssr: false });

/**
 * Mounts the chat widget only if the server reports a configured API key.
 * Checked at runtime (not build time, which is when env vars are absent in
 * Docker builds) and after the page is idle, so the widget's JS is never on
 * the critical path.
 */
export default function ChatLoader() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const check = () => {
      fetch("/api/chat", { method: "GET" })
        .then((r) => (r.ok ? r.json() : { enabled: false }))
        .then((d: { enabled?: boolean }) => { if (!cancelled && d.enabled) setEnabled(true); })
        .catch(() => { /* chat stays hidden */ });
    };
    const hasIdle = typeof window.requestIdleCallback === "function";
    const handle = hasIdle ? window.requestIdleCallback(check, { timeout: 3000 }) : window.setTimeout(check, 1500);
    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(handle); else window.clearTimeout(handle);
    };
  }, []);

  return enabled ? <ChatWidget /> : null;
}
