import { useGame } from "../../game/state";
import { SUSPECTS, SUSPECT_ORDER } from "../../game/content/suspects";
import {
  Document,
  DocumentHeading,
  DocumentSubheading,
} from "../Document/Document";
import { Stamp } from "../Stamp/Stamp";

export function AccusationScreen() {
  const accusations = useGame((s) => s.accusations);
  const toggle = useGame((s) => s.toggleAccusation);
  const confirm = useGame((s) => s.confirmAccusations);
  const unlocks = useGame((s) => s.unlocks);

  return (
    <Document
      fileRef="DG/1951/ACC/01"
      classification="MOST SECRET — DIRECTOR-GENERAL — PERSONAL"
      date="At the close of the term"
    >
      <div className="mb-2 flex justify-end">
        <Stamp tone="red" rotation={-6}>
          DECISION REQUIRED
        </Stamp>
      </div>
      <DocumentHeading>Recommendation to the Cabinet</DocumentHeading>
      <DocumentSubheading>
        Up to three names &mdash; or none at all
      </DocumentSubheading>

      <p className="mt-3 font-serif text-[1.02rem] leading-relaxed text-charcoal">
        The investigation period is at an end. You may now recommend, against
        any or none of the Subjects, that further action be taken. The
        Director-General's recommendation is final and cannot be revised this
        term. Recommendations against innocent men incur a cost the Service
        will, in time, be asked to pay.
      </p>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {SUSPECT_ORDER.map((id) => {
          const s = SUSPECTS[id];
          const selected = accusations.includes(id);
          const u = unlocks[id];
          const openedCount =
            (u.surveillance ? 1 : 0) +
            (u.technical ? 1 : 0) +
            (u.liaison ? 1 : 0);
          const atCap = accusations.length >= 3 && !selected;
          return (
            <li
              key={id}
              className={
                "border p-4 transition-colors " +
                (selected
                  ? "border-oxblood bg-oxblood/10"
                  : atCap
                  ? "border-charcoal/15 opacity-40"
                  : "border-charcoal/30 hover:border-navy")
              }
            >
              <div className="file-ref text-charcoal/70">{s.fileRef}</div>
              <h3 className="mt-1 font-serif text-lg font-semibold uppercase tracking-wide text-navy">
                {s.name}
              </h3>
              <div className="signature text-sm text-charcoal/80">
                {s.currentRole}
              </div>
              <div className="mt-2 typewriter text-[0.66rem] uppercase tracking-[0.22em] text-charcoal/70">
                Sections opened: {openedCount}/3
              </div>
              <div className="mt-3 flex justify-end">
                <button
                  className={selected ? "period danger" : "period"}
                  disabled={atCap}
                  onClick={() => toggle(id)}
                >
                  {selected ? "Withdraw" : "Recommend Against"}
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-charcoal/20 pt-4">
        <div className="typewriter text-[0.72rem] uppercase tracking-[0.22em] text-charcoal">
          Names recommended:&nbsp;
          <span className="text-oxblood">{accusations.length}</span>
          &nbsp;/&nbsp;3
        </div>
        <button className="period danger" onClick={confirm}>
          Sign &amp; Despatch &rarr;
        </button>
      </div>
    </Document>
  );
}
