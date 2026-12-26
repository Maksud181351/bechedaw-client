"use client";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import Link from "next/link";
import { publicApi, taka } from "@/lib/api";
import { Spinner } from "./ui";

const hints = ["Used iPhone under 30000 in Dhaka", "How do payments work?", "How can I become a seller?"];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ role: "assistant", content: "Hi! I'm Bechedaw Assistant. Tell me what you're looking for and I'll search real listings for you." }]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef();
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, busy, open]);

  async function send(t) {
    const content = (t ?? text).trim();
    if (!content || busy) return;
    const next = [...msgs, { role: "user", content }];
    setMsgs(next); setText(""); setBusy(true);
    try {
      const r = await publicApi("/ai/chat", { method: "POST", body: { messages: next.slice(1).map(({ role, content }) => ({ role, content })) } });
      setMsgs([...next, { role: "assistant", content: r.reply, listings: r.listings }]);
    } catch (e) {
      setMsgs([...next, { role: "assistant", content: e.message || "Sorry, I'm having trouble right now.", error: true }]);
    } finally { setBusy(false); }
  }
  return (
    <>
      <button onClick={() => setOpen(!open)} aria-label="Open shopping assistant" className="fixed bottom-5 right-5 z-[60] grid h-14 w-14 place-items-center rounded-full bg-jade text-white shadow-lg transition hover:scale-105 hover:bg-jade-dark">
        {open ? <X /> : <MessageCircle />}
      </button>
      {open && (
        <div className="card fixed bottom-24 right-3 z-[60] flex h-[32rem] w-[calc(100vw-1.5rem)] max-w-sm flex-col overflow-hidden shadow-2xl sm:right-5">
          <div className="flex items-center gap-2 bg-jade px-4 py-3 text-white"><Sparkles size={18} className="text-marigold" /><div><p className="font-display font-bold leading-none">Bechedaw Assistant</p><p className="text-xs text-white/70">Finds real listings only</p></div></div>
          <div className="flex-1 space-y-3 overflow-y-auto bg-cream p-3">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : ""}>
                <div className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm ${m.role === "user" ? "bg-jade text-white" : m.error ? "bg-clay/10 text-clay" : "bg-white"}`}>
                  {m.content}
                  {m.listings?.length > 0 && <div className="mt-2 space-y-2">{m.listings.map((l) => (
                    <Link key={l._id} href={`/listings/${l._id}`} className="flex items-center gap-2 rounded-xl border border-jade/15 p-2 text-ink hover:bg-jade-soft">
                      <img src={l.image} alt="" className="h-12 w-12 rounded-lg object-cover" /><span className="min-w-0"><span className="block truncate font-semibold">{l.title}</span><span className="text-xs text-jade">{taka(l.price)} · {l.location}</span></span>
                    </Link>))}</div>}
                </div>
              </div>
            ))}
            {msgs.length === 1 && <div className="flex flex-wrap gap-2">{hints.map((h) => <button key={h} onClick={() => send(h)} className="rounded-full border border-jade/25 bg-white px-3 py-1.5 text-xs hover:bg-jade-soft">{h}</button>)}</div>}
            {busy && <div className="flex items-center gap-2 text-sm text-ink/60"><Spinner /> Thinking…</div>}
            <div ref={end} />
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex gap-2 border-t border-jade/10 bg-white p-3">
            <input value={text} onChange={(e) => setText(e.target.value)} maxLength={500} placeholder="Ask about products…" className="input" aria-label="Message" />
            <button className="btn-primary px-3" disabled={busy || !text.trim()} aria-label="Send"><Send size={16} /></button>
          </form>
        </div>
      )}
    </>
  );
}
