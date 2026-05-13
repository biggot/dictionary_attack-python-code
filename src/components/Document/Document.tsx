import type { ReactNode } from "react";
import { useGame } from "../../game/state";
import { Seal } from "../Seal/Seal";
import { ClassificationBar } from "../Stamp/Stamp";

interface DocumentProps {
  children: ReactNode;
  fileRef?: string;
  date?: string;
  classification?: string;
  registry?: string;
  /** Hide the corner seal/motto block. */
  bare?: boolean;
  className?: string;
}

export function Document({
  children,
  fileRef,
  date = "November 1951",
  classification = "MOST SECRET — UK EYES ONLY",
  registry,
  bare = false,
  className = "",
}: DocumentProps) {
  const identity = useGame((s) => s.identity);
  return (
    <div className="flex justify-center px-4 py-8 sm:py-12">
      <article
        className={
          "paper-bg deckle relative w-full max-w-3xl px-8 py-8 sm:px-12 sm:py-10 " +
          className
        }
      >
        {!bare && (
          <header className="mb-6 flex items-start justify-between gap-6">
            <div className="flex items-start gap-3">
              <Seal id={identity.sealId} size={56} mono />
              <div className="pt-1">
                <div className="typewriter text-[0.68rem] uppercase tracking-[0.24em] text-navy">
                  {identity.serviceName}
                </div>
                <div className="signature mt-0.5 text-sm">
                  {identity.motto}
                </div>
              </div>
            </div>
            <div className="text-right">
              {fileRef && (
                <div className="file-ref text-charcoal">
                  FILE REF.&nbsp;&nbsp;{fileRef}
                </div>
              )}
              <div className="file-ref mt-1 text-charcoal">{date}</div>
              {registry && (
                <div className="file-ref mt-1 text-charcoal">{registry}</div>
              )}
            </div>
          </header>
        )}
        <ClassificationBar text={classification} />
        <div className="mt-6">{children}</div>
        <ClassificationBar text={classification} />
        <footer className="mt-3 flex justify-between text-[0.65rem] file-ref text-charcoal/70">
          <span>END OF DOCUMENT</span>
          <span>RETURN TO REGISTRY</span>
        </footer>
      </article>
    </div>
  );
}

export function DocumentHeading({ children }: { children: ReactNode }) {
  return (
    <h1 className="mb-2 text-center font-serif text-3xl font-semibold tracking-wide text-navy">
      {children}
    </h1>
  );
}

export function DocumentSubheading({ children }: { children: ReactNode }) {
  return (
    <div className="mb-6 text-center typewriter text-[0.72rem] uppercase tracking-[0.32em] text-charcoal">
      {children}
    </div>
  );
}

export function SectionHead({ children }: { children: ReactNode }) {
  return (
    <h2 className="rule-double mt-6 pt-2 font-serif text-lg font-semibold uppercase tracking-[0.18em] text-navy">
      {children}
    </h2>
  );
}

export function Body({ children }: { children: ReactNode }) {
  return (
    <p className="mt-3 font-serif text-[1.02rem] leading-relaxed text-charcoal">
      {children}
    </p>
  );
}

export function RedactedBlock({ lines = 3 }: { lines?: number }) {
  return (
    <div className="mt-3 space-y-1.5">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="redacted-block"
          style={{
            width: `${85 - (i % 3) * 12}%`,
            height: "1.15rem",
          }}
        />
      ))}
    </div>
  );
}
