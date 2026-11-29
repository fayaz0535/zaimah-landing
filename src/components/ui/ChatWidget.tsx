"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { COMPANY, PRODUCTS } from "@/lib/site";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING: Msg = {
  role: "assistant",
  content: `Hi, I'm the ${COMPANY.name} assistant. Ask me about our services, ${PRODUCTS.funnl.name}, ${PRODUCTS.sprintx.name}, or how to get started.`,
};

const FOCUSABLE = 'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    // Return focus to the launcher so keyboard users aren't dropped at the top of the page
    requestAnimationFrame(() => fabRef.current?.focus());
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 120);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { close(); return; }
      if (e.key !== "Tab" || !panelRef.current) return;
      // Keep Tab inside the dialog while it is open
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.clearTimeout(t); window.removeEventListener("keydown", onKey); };
  }, [open, close]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  const send = async () => {
    const text = input.trim();
    if (!text || busy) return;
    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      const data = (await res.json().catch(() => ({}))) as { reply?: string };
      const reply = res.ok && data.reply
        ? data.reply
        : res.status === 429
          ? "You're sending messages quickly. Give me a moment and try again."
          : `Sorry, I'm having trouble right now. Please email ${COMPANY.email} and a human will help.`;
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: `Something went wrong. Please email ${COMPANY.email}.` }]);
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  };

  return (
    <div className="chat">
      {open && (
        <div ref={panelRef} className="chat__panel" role="dialog" aria-modal="true" aria-label={`Chat with ${COMPANY.name}`}>
          <div className="chat__head">
            <b>Ask {COMPANY.name}</b>
            <button type="button" onClick={close} aria-label="Close chat"><X size={18} /></button>
          </div>
          <div ref={logRef} className="chat__log" role="log" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`chat__msg chat__msg--${m.role === "user" ? "me" : "ai"}`}>{m.content}</div>
            ))}
            {busy && <div className="chat__msg chat__msg--ai chat__typing" aria-label="Typing"><i /><i /><i /></div>}
          </div>
          <form className="chat__form" onSubmit={(e) => { e.preventDefault(); send(); }}>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything…"
              aria-label="Your message"
              maxLength={1000}
              disabled={busy}
            />
            <button type="submit" aria-label="Send" disabled={!input.trim() || busy}><Send size={16} /></button>
          </form>
          <div className="chat__foot">AI assistant. For anything important, email {COMPANY.email}.</div>
        </div>
      )}
      <button
        ref={fabRef}
        type="button"
        className="chat__fab"
        onClick={() => (open ? close() : setOpen(true))}
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        aria-haspopup="dialog"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
}
