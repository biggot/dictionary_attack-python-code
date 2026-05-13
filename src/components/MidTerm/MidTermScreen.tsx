import { useGame } from "../../game/state";
import { SUSPECTS, SUSPECT_ORDER } from "../../game/content/suspects";
import {
  Document,
  DocumentHeading,
  DocumentSubheading,
  SectionHead,
  Body,
} from "../Document/Document";
import { Stamp } from "../Stamp/Stamp";

const TYPE_LABEL = {
  surveillance: "A4 / Surveillance",
  technical: "Technical / Intercept",
  liaison: "Liaison / Sister-Service",
} as const;

export function MidTermScreen() {
  const event = useGame((s) => s.midTermEvent);
  const unlocks = useGame((s) => s.unlocks);
  const proceed = useGame((s) => s.proceedFromMidterm);

  // Build a short list of what's been opened so far.
  const opened: string[] = [];
  for (const id of SUSPECT_ORDER) {
    for (const t of ["surveillance", "technical", "liaison"] as const) {
      if (unlocks[id][t]) {
        opened.push(`${SUSPECTS[id].name.split(" ").slice(-1)[0]} — ${TYPE_LABEL[t]}`);
      }
    }
  }

  return (
    <Document
      fileRef="DG/1951/INT-UPD/01"
      classification="MOST SECRET — DIRECTOR-GENERAL"
      date="Mid-term Brief"
    >
      <div className="mb-2 flex justify-end">
        <Stamp tone="red" rotation={-4}>
          INTERIM
        </Stamp>
      </div>
      <DocumentHeading>Mid-Term Position</DocumentHeading>
      <DocumentSubheading>
        For Personal Attention of the Director-General
      </DocumentSubheading>

      <p className="mt-4 font-serif text-[1.02rem] leading-relaxed text-charcoal">
        The first half of the investigation period has produced the material
        below. The second allocation is now open to you. The remaining points,
        once spent, cannot be recalled.
      </p>

      <SectionHead>Sections Now Open</SectionHead>
      {opened.length === 0 ? (
        <Body>
          No restricted sections have been opened. The dossiers stand as they
          were issued.
        </Body>
      ) : (
        <ul className="mt-3 list-disc pl-6 font-serif text-[1.0rem] text-charcoal">
          {opened.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      )}

      {event && (
        <>
          <SectionHead>Of Note This Week</SectionHead>
          <div className="mt-3 border-l-4 border-oxblood bg-paper-shadow/40 p-4">
            <div className="typewriter text-[0.72rem] uppercase tracking-[0.22em] text-oxblood">
              {event.headline}
            </div>
            <Body>{event.body}</Body>
          </div>
        </>
      )}

      <div className="mt-8 flex items-center justify-between border-t border-charcoal/20 pt-4">
        <p className="signature text-sm italic text-charcoal/70">
          Read, initialled, returned.
        </p>
        <button className="period" onClick={proceed}>
          Proceed to Second Allocation &rarr;
        </button>
      </div>
    </Document>
  );
}
