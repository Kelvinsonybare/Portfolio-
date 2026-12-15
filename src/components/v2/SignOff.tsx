"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { site } from "@/content/site";
import { GrainGlow } from "@/components/ui/GrainGlow";
import { SIGNATURE_PATH, SIGNATURE_VIEWBOX } from "./signature";

const lagos = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { timeZone: site.clock.timeZone, ...opts }).format(new Date());

/**
 * The end of the home page: Kelvin's name signs itself across a line, an
 * "Open to work" stamp lands beside it, and the page asks for the next step.
 * The signature only plays once it scrolls into view; with reduced motion it
 * is simply there.
 */
export function SignOff() {
  const box = useRef<HTMLElement>(null);
  const outline = useRef<SVGPathElement>(null);
  const [play, setPlay] = useState(false);
  const [signed, setSigned] = useState<string | null>(null);

  useEffect(() => {
    setSigned(`${lagos({ day: "numeric", month: "short", year: "numeric" })}, Lagos · ${lagos({ hour: "2-digit", minute: "2-digit", hour12: false })} WAT`);
    const p = outline.current;
    if (p) {
      const len = Math.ceil(p.getTotalLength());
      p.style.setProperty("--len", String(len));
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlay(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setPlay(true);
        io.disconnect();
      }
    }, { threshold: 0.45 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={box} aria-labelledby="signoff-heading" data-play={play ? "1" : "0"} className="v2-signoff relative isolate overflow-hidden py-20 md:py-28">
      {/* A low glow rising under the buttons: the last light on the page. */}
      <div aria-hidden className="v2-glow pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[30%]">
        <GrainGlow x="50%" />
      </div>
      <div className="relative mx-auto max-w-[60rem]">
        <p className="hidden text-center text-[1rem] text-muted md:block">Signed, and open to the next brief</p>

        <div className="relative mt-16 md:mt-6">
          <svg viewBox={SIGNATURE_VIEWBOX} role="img" aria-label="Kelvin Sonybare's signature" className="mx-auto block w-full max-w-[52rem] overflow-visible">
            <defs>
              <linearGradient id="sig-ink" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="var(--accent)" />
                <stop offset="1" stopColor="#4aa8f0" />
              </linearGradient>
              {/* The fill is revealed by a soft-edged band sweeping left to right, like wet ink following the pen. */}
              <linearGradient id="sig-sweep-grad" x1="0" x2="1">
                <stop offset="0" stopColor="#fff" />
                <stop offset="0.92" stopColor="#fff" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <mask id="sig-sweep" maskUnits="userSpaceOnUse" x="-19" y="-808" width="4583" height="1195">
                <rect className="v2-sig-sweep" x="-19" y="-808" width="5160" height="1195" fill="url(#sig-sweep-grad)" />
              </mask>
            </defs>
            <path d={SIGNATURE_PATH} fill="url(#sig-ink)" mask="url(#sig-sweep)" className="v2-sig-fill" />
            <path ref={outline} d={SIGNATURE_PATH} fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="v2-sig-line" />
          </svg>

          {/* The stamp */}
          <svg viewBox="0 0 200 200" aria-hidden className="v2-stamp absolute -top-20 right-0 w-[clamp(5.5rem,15vw,9.5rem)] text-[#15803d] md:-bottom-14 md:-right-28 md:top-auto dark:text-[#4ade80]">
            <defs>
              <filter id="stamp-rough">
                <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n" />
                <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" />
              </filter>
              <path id="stamp-ring" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
            </defs>
            <g filter="url(#stamp-rough)" fill="none" stroke="currentColor">
              <circle cx="100" cy="100" r="94" strokeWidth="5" />
              <circle cx="100" cy="100" r="56" strokeWidth="2.5" />
              <text fill="currentColor" stroke="none" fontSize="13.5" fontWeight="700" style={{ fontFamily: "var(--font-display)" }}>
                <textPath href="#stamp-ring" textLength="446" lengthAdjust="spacing">KELVIN SONYBARE · PRODUCT DESIGNER · LAGOS ·</textPath>
              </text>
              <g transform="rotate(-14 100 100)">
                <rect x="38" y="80" width="124" height="42" rx="6" strokeWidth="3" />
                <text x="100" y="100" textAnchor="middle" fill="currentColor" stroke="none" fontSize="19" fontWeight="800" style={{ fontFamily: "var(--font-display)" }}>OPEN TO</text>
                <text x="100" y="117" textAnchor="middle" fill="currentColor" stroke="none" fontSize="15" fontWeight="800" letterSpacing="2" style={{ fontFamily: "var(--font-display)" }}>WORK</text>
              </g>
            </g>
          </svg>
        </div>

        <div className="mt-2 flex items-center gap-3 px-1">
          <span aria-hidden className="text-[1.25rem] leading-none text-muted">×</span>
          <span aria-hidden className="v2-sig-rule h-px flex-1 origin-left bg-line-strong" />
        </div>
        <div className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 px-1 text-[0.9375rem] text-muted">
          <span>{site.name}, {site.role}</span>
          <span suppressHydrationWarning>{signed ? `Signed ${signed}` : "Signed in Lagos"}</span>
        </div>

        <div className="mt-16 text-center md:mt-20">
          <h2 id="signoff-heading" className="font-display text-[clamp(2rem,1.4rem+2.6vw,3.5rem)] font-[600] leading-[1] tracking-[-0.035em]">
            Read this far? Let&apos;s talk.
          </h2>
          <p className="mx-auto mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed text-muted md:text-[1.125rem]">
            I&apos;m open to product design and design engineering roles, and selected freelance projects. Tell me what you&apos;re building.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            <Link href="/contact" className="v2-btn bg-accent text-accent-fg">Start a conversation</Link>
            <a href={`mailto:${site.email}`} className="v2-btn border border-line-strong bg-card text-fg">
              <Mail aria-hidden className="size-4" /> Email me
            </a>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="v2-btn border border-line-strong bg-card text-fg">
              <MessageCircle aria-hidden className="size-4" /> WhatsApp<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
