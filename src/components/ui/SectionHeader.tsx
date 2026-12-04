import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionHeaderProps {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  id?: string;
  action?: ReactNode;
  className?: string;
}

/** Editorial section heading: mono index + label over a rule, then a large title. */
export function SectionHeader({ index, eyebrow, title, id, action, className }: SectionHeaderProps) {
  return (
    <Reveal className={cn("mb-10 md:mb-16", className)}>
      <div className="rule-draw label flex items-center gap-3 pt-4 text-muted">
        {index && <span className="text-accent">{index}</span>}
        <span>{eyebrow}</span>
      </div>
      <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 id={id} className="max-w-3xl text-h2 font-medium text-balance">
          {title}
        </h2>
        {action}
      </div>
    </Reveal>
  );
}
