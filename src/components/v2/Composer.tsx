"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const TOPICS = [
  { id: "role", label: "A full-time role", subject: "A role at", starter: "Hi Kelvin, we're hiring for a product design role and I think you'd be a good fit." },
  { id: "project", label: "A freelance project", subject: "A project with", starter: "Hi Kelvin, I have a project I'd like your help with." },
  { id: "other", label: "Something else", subject: "Hello from", starter: "Hi Kelvin," },
] as const;

/**
 * A short form that writes the message for you and hands it to your own email
 * app or WhatsApp, already addressed. Nothing is sent from this site, so
 * nothing is stored here either. The message also appears as a chat bubble,
 * so you can see how it reads.
 */
export function Composer({ email, whatsapp }: { email: string; whatsapp: string }) {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]["id"]>("role");
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [sentBy, setSentBy] = useState<"email" | "whatsapp" | null>(null);
  const [copied, setCopied] = useState<"msg" | "email" | null>(null);
  const copy = async (what: "msg" | "email") => {
    try {
      await navigator.clipboard.writeText(what === "msg" ? `${subject()}\n\n${body()}` : email);
      setCopied(what);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {}
  };
  const id = useId();
  const t = TOPICS.find((x) => x.id === topic)!;

  const body = () => {
    const text = msg.trim() || t.starter;
    const sign = [name.trim(), org.trim()].filter(Boolean).join(", ");
    return sign ? `${text}\n\n${sign}` : text;
  };
  const subject = () => `${t.subject} ${org.trim() || name.trim() || "your site"}`;

  const send = (via: "email" | "whatsapp") => {
    if (!msg.trim()) {
      setError("Write a line or two first, so I know what it's about.");
      document.getElementById(`${id}-msg`)?.focus();
      return;
    }
    setError("");
    setSentBy(via);
    const url =
      via === "email"
        ? `mailto:${email}?subject=${encodeURIComponent(subject())}&body=${encodeURIComponent(body())}`
        : `https://wa.me/${whatsapp}?text=${encodeURIComponent(body())}`;
    window.open(url, via === "email" ? "_self" : "_blank", "noopener");
  };

  const field = "w-full rounded-2xl border border-line-strong bg-bg px-4 py-3 text-[1rem] outline-none transition-colors placeholder:text-muted focus-visible:border-accent focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/20";

  return (
    <div className="grid overflow-hidden rounded-[2rem] bg-card shadow-[0_40px_80px_-50px_rgba(13,27,42,0.5)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <form className="p-6 md:p-10" onSubmit={(e) => { e.preventDefault(); send("email"); }} noValidate>
        <fieldset>
          <legend className="font-display text-[1.375rem] font-bold tracking-[-0.02em]">What&apos;s it about?</legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {TOPICS.map((x) => (
              <label key={x.id} className={cn("cursor-pointer rounded-full border px-4 py-2.5 text-[0.9375rem] font-medium transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-accent/25", topic === x.id ? "border-fg bg-fg text-bg" : "border-line-strong hover:border-fg")}>
                <input type="radio" name={`${id}-topic`} value={x.id} checked={topic === x.id} onChange={() => setTopic(x.id)} className="sr-only" />
                {x.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-name`} className="text-[0.9375rem] font-medium">Your name</label>
            <input id={`${id}-name`} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={cn(field, "mt-2")} />
          </div>
          <div>
            <label htmlFor={`${id}-org`} className="text-[0.9375rem] font-medium">Company <span className="font-normal text-muted">(optional)</span></label>
            <input id={`${id}-org`} autoComplete="organization" value={org} onChange={(e) => setOrg(e.target.value)} className={cn(field, "mt-2")} />
          </div>
        </div>
        <div className="mt-4">
          <label htmlFor={`${id}-msg`} className="text-[0.9375rem] font-medium">Message</label>
          <textarea
            id={`${id}-msg`}
            rows={5}
            value={msg}
            onChange={(e) => { setMsg(e.target.value); if (error) setError(""); }}
            placeholder={t.starter}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-err` : `${id}-hint`}
            className={cn(field, "mt-2 resize-y", error && "border-[#c0392b]")}
          />
          {error ? (
            <p id={`${id}-err`} role="alert" className="mt-2 text-[0.9375rem] font-medium text-[#b3261e]">{error}</p>
          ) : (
            <p id={`${id}-hint`} className="mt-2 text-[0.875rem] text-muted">Sending opens your email app or WhatsApp with this message filled in.</p>
          )}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <button type="submit" className="v2-btn bg-fg text-bg">
            <Mail aria-hidden className="size-4" /> Send by email
          </button>
          <button type="button" onClick={() => send("whatsapp")} className="v2-btn bg-[#25D366] text-[#0d1b2a]">
            <MessageCircle aria-hidden className="size-4" /> Send on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </button>
        </div>
        {sentBy && (
          <div role="status" className="v2-in mt-5 rounded-2xl border border-line-strong bg-bg p-4 text-[0.9375rem]">
            <p className="font-medium">{sentBy === "email" ? "Your email app should have opened with the message ready." : "WhatsApp should have opened with the message ready."}</p>
            <p className="mt-1 text-muted">Nothing opened? Copy the message and send it to {email} from wherever you write email.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={() => copy("msg")} className="rounded-full border border-line-strong px-4 py-2 font-medium hover:border-fg">
                {copied === "msg" ? "Message copied" : "Copy message"}
              </button>
              <button type="button" onClick={() => copy("email")} className="rounded-full border border-line-strong px-4 py-2 font-medium hover:border-fg">
                {copied === "email" ? "Address copied" : "Copy email address"}
              </button>
            </div>
          </div>
        )}
      </form>

      {/* Live preview of the message as a chat thread. */}
      <div aria-hidden className="relative flex min-h-[22rem] flex-col justify-end gap-3 bg-[radial-gradient(circle_at_70%_10%,#4aa8f0,#0a6fc7_55%,#073f73)] p-6 md:p-10">
        <span className="absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1.4px)] [background-size:16px_16px]" />
        <div className="relative flex items-center gap-3 self-start rounded-full bg-white/15 py-1.5 pl-1.5 pr-4 text-white backdrop-blur">
          <Image src="/images/kelvin-avatar.webp" alt="" width={817} height={900} sizes="2.5rem" className="size-9 rounded-full bg-white/20 object-cover object-top" />
          <span className="text-[0.9375rem] font-medium">Kelvin Sonybare</span>
        </div>
        <p className="relative mt-auto max-w-[85%] self-start rounded-[1.25rem] rounded-bl-md bg-white px-4 py-3 text-[0.9375rem] leading-snug text-[#0d1b2a]">
          Hi, I&apos;m Kelvin. What would you like to talk about?
        </p>
        <p key={topic} className="v2-in relative max-w-[90%] self-end whitespace-pre-line rounded-[1.25rem] rounded-br-md bg-[#ffc83d] px-4 py-3 text-[0.9375rem] leading-snug text-[#0d1b2a]">
          {body()}
        </p>
        <p className="relative self-end text-[0.75rem] text-white/80">{topic === "role" ? "Role" : topic === "project" ? "Project" : "Message"} · draft</p>
      </div>
    </div>
  );
}
