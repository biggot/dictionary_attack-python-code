import { useGame } from "../../game/state";
import { SUSPECTS } from "../../game/content/suspects";
import {
  Document,
  DocumentHeading,
  DocumentSubheading,
  SectionHead,
  Body,
} from "../Document/Document";
import { Stamp } from "../Stamp/Stamp";
import type { OutcomeAxes } from "../../game/types";

export function DebriefScreen() {
  const outcome = useGame((s) => s.outcome);
  const accused = useGame((s) => s.accusations);
  const restart = useGame((s) => s.restart);

  if (!outcome) return null;

  const moles = accused.filter((id) => SUSPECTS[id].truth === "mole");
  const innocents = accused.filter((id) => SUSPECTS[id].truth === "innocent");

  return (
    <Document
      fileRef="DG/1951/DEBRIEF/01"
      classification="MOST SECRET — DIRECTOR-GENERAL"
      date="Three weeks after despatch"
    >
      <div className="mb-2 flex justify-end gap-2">
        <Stamp tone="navy" rotation={-3}>
          DEBRIEF
        </Stamp>
      </div>
      <DocumentHeading>Debrief — Section Heads</DocumentHeading>
      <DocumentSubheading>Whitmore (Sec. A) · Aldridge (Sec. B)</DocumentSubheading>

      <Body>{outcome.summary}</Body>

      <SectionHead>Disposition of the Recommended</SectionHead>
      {accused.length === 0 ? (
        <Body>No recommendations were despatched. No dispositions.</Body>
      ) : (
        <ul className="mt-3 grid gap-1 font-serif text-[1.0rem] text-charcoal">
          {accused.map((id) => {
            const s = SUSPECTS[id];
            const right = s.truth === "mole";
            return (
              <li key={id} className="flex items-baseline justify-between">
                <span>
                  <span className="signature">
                    {s.name.split(" ").slice(-1)[0]}
                  </span>
                  <span className="text-charcoal/70"> — {s.currentRole}</span>
                </span>
                <span
                  className={
                    "typewriter text-[0.7rem] uppercase tracking-[0.22em] " +
                    (right ? "text-navy" : "text-oxblood")
                  }
                >
                  {right ? "Penetration confirmed" : "Innocent — released"}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      <SectionHead>The Meeting</SectionHead>
      <div className="mt-4 space-y-4">
        {outcome.dialogue.map((line, i) => (
          <div key={i} className="flex gap-4">
            <div className="w-24 shrink-0">
              <div className="typewriter text-[0.72rem] uppercase tracking-[0.2em] text-navy">
                {line.speaker}
              </div>
              <div className="signature text-xs text-charcoal/60">
                {line.speaker === "Whitmore" ? "Sec. A" : "Sec. B"}
              </div>
            </div>
            <p className="flex-1 font-serif text-[1.02rem] italic leading-relaxed text-charcoal">
              &ldquo;{line.text}&rdquo;
            </p>
          </div>
        ))}
      </div>

      <SectionHead>The Press Digest</SectionHead>
      <p className="mt-3 signature text-sm italic text-charcoal/70">
        Cuttings circulated by the Press Office. Three columns, three voices.
      </p>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {outcome.press.map((clip) => (
          <PressClippingCard key={clip.outlet} clip={clip} />
        ))}
      </div>

      <SectionHead>Five-Axis Outcome</SectionHead>
      <FiveAxis axes={outcome.axes} />

      <SectionHead>Verdict</SectionHead>
      <p className="mt-3 font-serif text-[1.05rem] italic leading-relaxed text-charcoal">
        {outcome.verdict}
      </p>
      <p className="mt-2 signature text-sm text-charcoal/60">
        Real penetration removed: {moles.length}.&nbsp; Innocent men flagged:{" "}
        {innocents.length}.
      </p>

      <div className="mt-10 border-t border-charcoal/30 pt-6 text-center">
        <div className="typewriter text-[0.7rem] uppercase tracking-[0.28em] text-oxblood">
          End of Vertical Slice
        </div>
        <p className="mt-2 signature text-sm italic text-charcoal/70">
          The cabinet returns the file to Registry. The term is closed.
        </p>
        <button className="period mt-5" onClick={restart}>
          Begin a New Term
        </button>
      </div>
    </Document>
  );
}

interface ClipProps {
  clip: {
    outlet: "The Times" | "Daily Mirror" | "New Statesman";
    date: string;
    headline: string;
    body: string;
  };
}

function PressClippingCard({ clip }: ClipProps) {
  const masthead =
    clip.outlet === "The Times"
      ? "serif"
      : clip.outlet === "Daily Mirror"
      ? "tabloid"
      : "essay";
  return (
    <div className="border border-charcoal/30 bg-paper-shadow/40 p-3">
      <div
        className={
          "border-b border-charcoal pb-1 text-center font-semibold tracking-tight " +
          (masthead === "serif"
            ? "font-serif text-lg"
            : masthead === "tabloid"
            ? "font-serif text-2xl italic"
            : "font-serif text-base uppercase tracking-[0.18em]")
        }
      >
        {clip.outlet}
      </div>
      <div className="mt-1 file-ref text-charcoal/70">{clip.date}</div>
      <h4
        className={
          "mt-2 " +
          (masthead === "tabloid"
            ? "font-serif text-xl font-bold uppercase tracking-tight text-oxblood"
            : masthead === "serif"
            ? "font-serif text-base font-semibold uppercase tracking-wide text-navy"
            : "font-serif text-sm font-semibold uppercase tracking-[0.16em] text-charcoal")
        }
      >
        {clip.headline}
      </h4>
      <p className="mt-2 font-serif text-[0.92rem] leading-snug text-charcoal">
        {clip.body}
      </p>
    </div>
  );
}

const AXIS_DEFS: { key: keyof OutcomeAxes; label: string; min: number; max: number }[] = [
  { key: "operational", label: "Operational", min: -2, max: 3 },
  { key: "asset", label: "Asset / Op-Sec", min: -2, max: 2 },
  { key: "secrecy", label: "Secrecy", min: -2, max: 2 },
  { key: "collateral", label: "Collateral", min: -3, max: 1 },
  { key: "futureLeverage", label: "Future Leverage", min: -2, max: 2 },
];

function FiveAxis({ axes }: { axes: OutcomeAxes }) {
  return (
    <ul className="mt-4 grid gap-2">
      {AXIS_DEFS.map((a) => (
        <li key={a.key}>
          <div className="mb-1 flex items-baseline justify-between">
            <span className="typewriter text-[0.7rem] uppercase tracking-[0.22em] text-charcoal">
              {a.label}
            </span>
            <span className="typewriter text-[0.8rem] text-navy">
              {axes[a.key] > 0 ? "+" : ""}
              {axes[a.key]}
            </span>
          </div>
          <AxisBar value={axes[a.key]} min={a.min} max={a.max} />
        </li>
      ))}
    </ul>
  );
}

function AxisBar({ value, min, max }: { value: number; min: number; max: number }) {
  const span = max - min;
  const zeroPct = ((0 - min) / span) * 100;
  const valuePct = ((value - min) / span) * 100;
  const isNeg = value < 0;
  const left = isNeg ? valuePct : zeroPct;
  const width = Math.abs(valuePct - zeroPct);
  return (
    <div className="relative h-3 w-full border border-charcoal/40 bg-paper-shadow/40">
      <div
        className="absolute top-0 h-full"
        style={{
          left: `${zeroPct}%`,
          width: "1px",
          background: "#2a2a2a",
        }}
      />
      <div
        className="absolute top-0 h-full"
        style={{
          left: `${left}%`,
          width: `${width}%`,
          background: isNeg ? "#7a2828" : "#1a2b4a",
        }}
      />
    </div>
  );
}
