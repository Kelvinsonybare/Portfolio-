import type { ProjectStory } from "@/lib/types";

/**
 * The case in brief, for people who have two minutes: the problem, what made
 * it hard, what I owned, the decisions, how it was built and what happened.
 */
export function CaseBrief({ story }: { story: ProjectStory }) {
  const cell = "bg-bg p-6 md:p-8";
  const h = "font-display text-[1.25rem] font-bold tracking-[-0.02em]";
  const p = "mt-3 text-[1rem] leading-relaxed text-muted";
  return (
    <section aria-labelledby="brief-heading" className="mt-14 md:mt-20">
      <h2 id="brief-heading" className="font-display text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] font-[780] leading-none tracking-[-0.035em]">
        The case in brief
      </h2>
      <div className="mt-6 grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        <div className={cell}>
          <h3 className={h}>The problem</h3>
          <p className={p}>{story.problem}</p>
        </div>
        <div className={cell}>
          <h3 className={h}>What made it hard</h3>
          <p className={p}>{story.challenge}</p>
        </div>
        <div className={cell}>
          <h3 className={h}>My role</h3>
          <p className={p}>{story.role}</p>
        </div>
        <div className={`${cell} md:col-span-2 lg:col-span-2`}>
          <h3 className={h}>Key decisions</h3>
          <ol className="mt-3 space-y-3">
            {story.approach.map((a, i) => (
              <li key={i} className="flex gap-3 text-[1rem] leading-relaxed text-muted">
                <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-full bg-fg text-[0.75rem] font-bold text-bg">{i + 1}</span>
                <span>{a}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className={cell}>
          <h3 className={h}>How it was built</h3>
          <p className={p}>{story.build}</p>
        </div>
        <div className={`${cell} bg-accent-soft md:col-span-2 lg:col-span-3`}>
          <h3 className={h}>Outcome</h3>
          <p className="mt-3 max-w-[60rem] text-[1.0625rem] leading-relaxed">{story.outcome}</p>
        </div>
      </div>
    </section>
  );
}
